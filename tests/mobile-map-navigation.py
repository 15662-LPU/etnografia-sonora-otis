"""Touch navigation regression. Run against the local static site with Playwright and Chrome."""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright


base = (sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8773/').rstrip('/') + '/'
output = Path(sys.argv[2]) if len(sys.argv) > 2 else Path('../output/revision-navegacion-movil')
output.mkdir(parents=True, exist_ok=True)
results = []


def swipe(session, page, x, y, dx, dy, fingers=1):
    def points(fraction):
        return [dict(x=x+dx*fraction+35*i, y=y+dy*fraction, id=i+1) for i in range(fingers)]
    session.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=points(0)))
    for step in range(1, 13):
        session.send('Input.dispatchTouchEvent', dict(type='touchMove', touchPoints=points(step/12)))
        page.wait_for_timeout(30)
    session.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
    page.wait_for_timeout(400)


def camera(page):
    return page.evaluate('() => [ ...puntoCeroMap.getCenter().toArray(), puntoCeroMap.getZoom(), puntoCeroMap.getBearing(), puntoCeroMap.getPitch() ]')


def same_camera(a, b):
    assert max(abs(x-y) for x, y in zip(a, b)) < 0.000001, (a, b)


def mobile(browser, width, height):
    print('Probando', width, flush=True)
    context = browser.new_context(viewport=dict(width=width, height=height), device_scale_factor=1, is_mobile=True, has_touch=True)
    context.route('**/analytics_events*', lambda route: route.abort())
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    session = context.new_cdp_session(page)
    page.goto(base, wait_until='domcontentloaded')
    page.locator('#cover-menu-toggle').tap()
    assert page.locator('#cover-capture').is_visible()
    page.go_back()
    page.wait_for_function("document.querySelector('#cover-menu-toggle').getAttribute('aria-expanded')==='false'")
    page.locator('#cover-menu-toggle').tap()
    page.locator('#cover-enter').tap()
    page.wait_for_selector('.pc-marker',timeout=65000)
    page.locator('#cover-splash').wait_for(state='hidden')
    assert 'Usa dos dedos' in page.locator('.maplibregl-cooperative-gesture-screen').text_content()
    page.wait_for_timeout(1000)
    if page.locator('#onboarding-start').is_visible():
        page.locator('#onboarding-start').tap()
        page.wait_for_timeout(1600)
    page.locator('#map-help-button').tap()
    page.wait_for_selector('#onboarding-overlay.open')
    page.go_back()
    page.locator('#onboarding-overlay').wait_for(state='hidden')
    start = camera(page)
    panel = page.locator('#mobile-panel-close')
    assert panel.get_attribute('aria-expanded') == 'false'
    assert not page.locator('#content-legend').is_visible()
    assert not page.locator('#mobile-list-btn').is_visible()
    assert panel.bounding_box()['height'] >= 44
    page.screenshot(path=output/f'panel-minimizado-{width}.png')
    box = panel.bounding_box()
    swipe(session,page,width/2,box['y']+22,0,-55)
    assert panel.get_attribute('aria-expanded') == 'true'
    assert page.locator('#mobile-list-btn').is_visible()
    page.evaluate('window.scrollTo(0,0)')
    swipe(session, page, width*.47, height*.51, 0, -145)
    assert page.evaluate('scrollY') > 40, 'El gesto sobre el mapa debe desplazar la página'
    same_camera(start,camera(page))
    page.locator('#mobile-filters-btn').tap()
    page.wait_for_selector('#mobile-filter-panel')
    podcast_filter = page.locator('#mobile-type-filters [data-type="podcast"]')
    podcast_filter.tap()
    page.go_back()
    page.wait_for_function("scrollY<2 && document.querySelector('#sidebar').classList.contains('sheet-collapsed')")
    panel.tap()
    page.locator('#mobile-filters-btn').tap()
    assert 'active' in podcast_filter.get_attribute('class').split()
    page.locator('#mobile-type-filters [data-type="all"]').tap()
    page.locator('#mobile-list-btn').tap()
    assert page.locator('.point-item').first.is_visible()
    assert page.locator('#point-list').bounding_box()['height'] > height
    swipe(session,page,width*.48,height*.72,0,-120)
    assert page.evaluate('scrollY') > height-100
    box = panel.bounding_box()
    swipe(session,page,width/2,box['y']+22,0,65)
    page.wait_for_function('scrollY<2')
    # Locate the real HTML marker using two-finger pans on the rendered map.
    for _ in range(12):
        x,y=page.locator('.pc-core').evaluate('(e)=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}')
        if abs(x-width*.5)<55 and abs(y-height*.46)<70:
            break
        dx=max(-70,min(70,width*.5-x))
        dy=max(-160,min(160,height*.46-y))
        swipe(session,page,width*.42,height*.51,dx,dy,2)
    before=camera(page)
    assert page.evaluate('scrollY') < 2
    page.screenshot(path=output/f'mapa-{width}.png')
    page.locator('.pc-core').tap(timeout=5000)
    page.wait_for_selector('#audio-sheet.open')
    page.wait_for_timeout(320)
    heading=page.locator('.mobile-sheet-title')
    title=heading.inner_text()
    body=page.locator('#audio-sheet-body')
    assert body.evaluate('(e)=>e.scrollTop')==0
    assert heading.bounding_box()['y'] >= body.bounding_box()['y']-1
    btn=page.locator('[data-mobile-action="play-inline"]')
    assert btn.bounding_box()['y']+44 < height
    btn.tap()
    page.wait_for_function("document.querySelector('#audio-sheet audio')?.currentTime>.12", timeout=25000)
    assert heading.bounding_box()['y'] >= body.bounding_box()['y']-1
    page.screenshot(path=output/f'ficha-{width}.png')
    handle = page.locator('#audio-sheet-toggle')
    sheet = page.locator('#audio-sheet')
    page.evaluate("window.pruebaAudio = document.querySelector('#audio-sheet audio')")
    handle.tap()
    page.wait_for_selector('#audio-sheet.minimized')
    assert sheet.bounding_box()['height'] <= 60
    assert not body.is_visible() and not page.locator('#map').evaluate('e=>e.inert')
    assert page.locator('#mobile-panel-close').bounding_box()['y'] >= sheet.bounding_box()['y'] + sheet.bounding_box()['height']
    attribution = page.locator('.maplibregl-ctrl-attrib').bounding_box()
    assert attribution['y'] + attribution['height'] <= sheet.bounding_box()['y']
    same_camera(before,camera(page))
    page.screenshot(path=output/f'ficha-minimizada-{width}.png')
    panel.tap()
    page.locator('#mobile-filters-btn').tap()
    page.go_back()
    page.wait_for_selector('#audio-sheet.minimized:visible')
    assert handle.is_visible() and panel.get_attribute('aria-expanded') == 'false'
    assert page.evaluate("pruebaAudio===document.querySelector('#audio-sheet audio') && !pruebaAudio.paused")
    elapsed = page.evaluate('pruebaAudio.currentTime')
    page.wait_for_function('t=>pruebaAudio.currentTime>t+.1',arg=elapsed)
    # The mini-player leaves the map interactive, and reopening keeps the new camera.
    swipe(session,page,width*.45,height*.46,40,35,2)
    assert camera(page) != before
    before = camera(page)
    box = handle.bounding_box()
    swipe(session,page,box['x']+30,box['y']+22,0,-55)
    assert handle.get_attribute('aria-expanded') == 'true'
    assert page.evaluate("pruebaAudio===document.querySelector('#audio-sheet audio') && !pruebaAudio.paused")
    swipe(session,page,width*.5,height*.79,0,-150)
    assert body.evaluate('(e)=>e.scrollTop')>0
    close=page.locator('#audio-sheet-close')
    assert close.evaluate('(e)=>{const r=e.getBoundingClientRect();return r.height>=44 && document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e}')
    close.tap()
    page.wait_for_function("!document.querySelector('#audio-sheet').classList.contains('open') && scrollY<2")
    same_camera(before,camera(page))
    assert page.evaluate('pruebaAudio.paused && !pruebaAudio.isConnected')
    # A different marker can be tapped directly while the first recording is playing.
    page.locator('.pc-core').tap()
    page.locator('[data-mobile-action="play-inline"]').tap()
    page.wait_for_function("document.querySelector('#audio-sheet audio')?.currentTime>.12")
    page.evaluate("window.pruebaAudio = document.querySelector('#audio-sheet audio')")
    handle.tap()
    page.wait_for_selector('#audio-sheet.minimized')
    # Select the next sound by its actual screen position, including clustered points.
    feature=page.evaluate("""() => {
      const m=puntoCeroMap,r=m.getCanvas().getBoundingClientRect();
      const choices=m.queryRenderedFeatures({layers:['unclustered-point','clusters']}).map(f=>{
        const p=m.project(f.geometry.coordinates),x=r.x+p.x,y=r.y+p.y;
        return {x,y,cluster:!!f.properties.point_count};
      }).filter(f=>document.elementFromPoint(f.x,f.y)?.tagName==='CANVAS' && f.y>85);
      return choices.find(f=>f.cluster)||choices[0];
    }""")
    assert feature,'Debe haber otro punto visible'
    page.touchscreen.tap(feature['x'],feature['y'])
    if feature['cluster']:
        page.wait_for_selector('.sound-group-item')
        handle.tap()
        assert 'Abrir grupo' in handle.inner_text()
        handle.tap()
        page.locator('.sound-group-item').first.tap()
    page.wait_for_selector('.mobile-sheet-title')
    assert page.evaluate('pruebaAudio.paused && !pruebaAudio.isConnected')
    assert page.locator('.mobile-sheet-title').inner_text()!=title
    second=page.locator('.mobile-sheet-title').inner_text()
    protected=page.locator('#audio-sheet [data-protected-audio-toggle]')
    if protected.count():
        protected.tap()
        page.wait_for_function("document.querySelector('#audio-sheet [data-protected-audio]')?.currentTime>.1",timeout=30000)
    page.go_back()
    page.wait_for_function("!document.querySelector('#audio-sheet').classList.contains('open') && scrollY<2")
    same_camera(before,camera(page))
    page.go_forward()
    page.wait_for_selector('.mobile-sheet-title')
    assert page.locator('.mobile-sheet-title').inner_text()==second
    page.locator('#audio-sheet-close').tap()
    page.wait_for_function("history.state?.puntoCeroView?.name==='map'")
    # Opening a distant record from the list must restore the previous camera as well.
    panel.tap()
    page.locator('#mobile-list-btn').tap()
    page.locator('.point-item[data-id="1"]').tap()
    page.wait_for_selector('#audio-sheet.open')
    assert page.locator('#audio-sheet .audio-link[href*="spotify.com"]').count()
    page.locator('#audio-sheet-close').tap()
    page.wait_for_function("history.state?.puntoCeroView?.name==='map' && scrollY<2")
    same_camera(before,camera(page))
    assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
    page.go_back()
    page.wait_for_selector('#cover-enter')
    assert page.locator('#cover-enter').is_enabled()
    page.locator('#cover-enter').tap()
    page.locator('#cover-splash').wait_for(state='hidden')
    same_camera(before,camera(page))
    if width == 360:
        page.goto(base+'index.html?id=28',wait_until='domcontentloaded')
        page.wait_for_selector('#audio-sheet.open',timeout=60000)
        assert page.locator('.mobile-sheet-title').inner_text()==title
        page.go_back()
        page.wait_for_function("history.state?.puntoCeroView?.name==='map' && !location.search.includes('id=')")
        assert not page.locator('#cover-splash').is_visible()
    assert not errors, errors
    results.append(dict(width=width,height=height,first=title,second=second,native_audio=True,camera=before,
                        panel_swipe=True,audio_while_minimized=True,pan_while_listening=True,back_forward=True))
    context.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome', headless=True,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for width,height in [(360,740),(390,844),(430,932)]:
        mobile(browser,width,height)
    desktop=browser.new_context(viewport=dict(width=1280,height=800))
    desktop.route('**/analytics_events*',lambda route:route.abort())
    page=desktop.new_page()
    page.goto(base,wait_until='domcontentloaded')
    assert page.locator('#cover-capture').is_visible() and not page.locator('#cover-menu-toggle').is_visible()
    page.locator('#cover-enter').click()
    page.wait_for_selector('.pc-marker',timeout=65000)
    page.locator('#cover-splash').wait_for(state='hidden')
    if page.locator('#onboarding-start').is_visible(): page.locator('#onboarding-start').click()
    page.locator('.point-item[data-id="28"]').click()
    page.wait_for_selector('.maplibregl-popup-content audio')
    page.locator('.maplibregl-popup-content audio').evaluate('(e)=>e.play()')
    page.wait_for_function("document.querySelector('.maplibregl-popup-content audio').currentTime>.1")
    page.locator('.maplibregl-popup-close-button').click()
    page.locator('.point-item[data-id="1"]').click()
    assert page.locator('.maplibregl-popup-content iframe').count() and not page.locator('#audio-sheet-close').is_visible()
    browser.close()
results.append(dict(width=1280,height=800,desktop_popup=True,native_audio=True))
(output/'verificacion.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
print('Recorrido verificado en las cuatro vistas.')
