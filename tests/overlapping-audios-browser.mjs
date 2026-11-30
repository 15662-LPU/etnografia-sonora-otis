import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const baseUrl = process.argv[2] || 'http://127.0.0.1:8765/';
const port = Number(process.env.CDP_PORT || 9847);
const profile = mkdtempSync(join(tmpdir(), 'punto-cero-dedupe-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', 'about:blank'
], { windowsHide: true, stdio: 'ignore' });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let socket;
try {
  let info;
  for (let i = 0; i < 100; i++) {
    try { info = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch { await sleep(100); }
  }
  assert.ok(info, 'Chrome started');
  socket = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  const pending = new Map();
  const exceptions = [];
  const requests = [];
  let nextId = 0;
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id); pending.delete(message.id);
      clearTimeout(entry.timer);
      message.error ? entry.reject(new Error(message.error.message)) : entry.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
    if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
  });
  function send(method, params = {}, sessionId) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timeout: ${method}`)); }, 30000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, sessionId);
  await send('Runtime.enable', {}, sessionId);
  await send('Network.enable', {}, sessionId);
  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true }, sessionId);
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  async function waitFor(expression, label, attempts = 120) {
    for (let i = 0; i < attempts; i++) {
      const value = await evaluate(expression);
      if (value) return value;
      await sleep(250);
    }
    const debug = await evaluate('({ audios: Array.from(document.querySelectorAll("audio")).map(a => ({ src: a.currentSrc, paused: a.paused, time: a.currentTime, ready: a.readyState, error: a.error?.message })), statuses: Array.from(document.querySelectorAll("[data-protected-audio-status]")).map(e => e.textContent) })');
    throw new Error(`Timed out waiting for ${label}: ${JSON.stringify(debug)}`);
  }


  const results=[];
  let nativeAudioPlayed=false;
  const artifactDirectory=process.env.OVERLAP_AUDIT_DIR || join(process.cwd(),'output','overlapping-audios');
  mkdirSync(artifactDirectory,{recursive:true});
  const screenshotPath=name=>join(artifactDirectory,name);
  await send('Network.setBlockedURLs',{urls:['https://open.spotify.com/embed/*']},sessionId);
  async function mapClick(coordinates,width){
    const point=await evaluate(`(()=>{const p=window.puntoCeroMap.project(${JSON.stringify(coordinates)}),r=window.puntoCeroMap.getCanvas().getBoundingClientRect();return {x:r.left+p.x,y:r.top+p.y};})()`);
    if(width<768){await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:point.x,y:point.y}]},sessionId);await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]},sessionId);}
    else {await send('Input.dispatchMouseEvent',{type:'mousePressed',x:point.x,y:point.y,button:'left',clickCount:1},sessionId);await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:point.x,y:point.y,button:'left',clickCount:1},sessionId);}
  }
  for(const width of [1280,390]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<768},sessionId);
    await send('Page.navigate',{url:baseUrl},sessionId);
    await waitFor('Boolean(document.querySelector("#cover-enter"))','map entry');
    await evaluate('localStorage.setItem("puntoCeroOnboardingSeen","true");document.querySelector("#cover-enter").click();true');
    await waitFor('window.puntoCeroMap?.getSource("sounds") && document.querySelectorAll(".point-item").length >= 70','map initialized');
    await evaluate('window.puntoCeroMap.jumpTo({center:[-99.13318,19.43263],zoom:7});true');
    await waitFor('window.puntoCeroMap.queryRenderedFeatures({layers:["clusters"]}).some(f=>f.properties.point_count>=30)','city cluster rendered');
    const cluster=await evaluate('(()=>{const fs=window.puntoCeroMap.queryRenderedFeatures({layers:["clusters"]});const f=fs.sort((a,b)=>b.properties.point_count-a.properties.point_count)[0];return {properties:f.properties,geometry:f.geometry};})()');
    const expected=await evaluate(`window.puntoCeroMap.getSource('sounds').getClusterLeaves(${cluster.properties.cluster_id},${cluster.properties.point_count},0).then(fs=>[...new Set(fs.map(f=>String(f.properties.id)))])`);
    await mapClick(cluster.geometry.coordinates,width);
    await waitFor('document.querySelectorAll(".sound-group-item").length>1','group opened by actual map input');
    const ids=await evaluate('Array.from(document.querySelectorAll(".sound-group-item")).map(b=>b.dataset.soundPointId)');
    assert.deepEqual(ids.slice().sort(),expected.slice().sort());assert.equal(ids.length,cluster.properties.point_count);
    await sleep(300);
    const layout=await evaluate('(()=>{const e=document.querySelector(".sound-group-list"),r=e.getBoundingClientRect();e.lastElementChild.scrollIntoView({block:"nearest"});const last=e.lastElementChild.getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:innerHeight,lastTop:last.top,lastBottom:last.bottom};})()');
    assert.ok(layout.top>=0&&layout.bottom<=layout.height,JSON.stringify(layout));
    assert.ok(layout.lastTop>=layout.top-1&&layout.lastBottom<=layout.bottom+1,JSON.stringify(layout));
    await evaluate('document.querySelector(".sound-group-list").scrollTop=0;true');
    const shot=await send('Page.captureScreenshot',{format:'png'},sessionId);writeFileSync(screenshotPath('grupo-'+width+'.png'),Buffer.from(shot.data,'base64'));
    for(const id of ids){
      await evaluate(`document.querySelector('.sound-group-item[data-sound-point-id="${id}"]').click();window.puntoCeroMap.stop();true`);
      const selector=width<768?'#audio-sheet-body':'.maplibregl-popup-content';
      const opened=await evaluate(`(()=>{const e=document.querySelector('${selector}');return {player:!!e.querySelector('audio,iframe'),back:!!e.querySelector('[data-sound-group-back]'),overflow:document.documentElement.scrollWidth>innerWidth,text:e.textContent};})()`);
      assert.ok(opened.player,'audio player for '+id);assert.ok(opened.back,'back to group '+id);assert.equal(opened.overflow,false);
      if(id==='70'&&width===1280){
        await evaluate(`document.querySelector('${selector} audio').play().then(()=>true)`);
        await waitFor(`document.querySelector('${selector} audio').currentTime>.1`,'native audio plays from group');
        nativeAudioPlayed=true;
        await evaluate(`document.querySelector('${selector} audio').pause();true`);
      }
      await evaluate(`document.querySelector('${selector} [data-sound-group-back]').click();true`);
      assert.equal(await evaluate('document.querySelectorAll(".sound-group-item").length'),ids.length);
    }
    results.push({width,clusterCount:cluster.properties.point_count,groupContainsAllLeaves:true,playersOpened:ids.length,backToGroup:true});
    await evaluate('window.closeCurrentPopup();window.puntoCeroMap.jumpTo({center:[-99.13318,19.43263],zoom:18});true');
    await waitFor('window.puntoCeroMap.queryRenderedFeatures(window.puntoCeroMap.project([-99.13318,19.43263]),{layers:["unclustered-point"]}).length>1','overlapping points at maximum zoom');
    const overlaps=await evaluate('(()=>{const fs=window.puntoCeroMap.queryRenderedFeatures(window.puntoCeroMap.project([-99.13318,19.43263]),{layers:["unclustered-point"]});return [...new Set(fs.map(f=>String(f.properties.id)))];})()');
    await mapClick([-99.13318,19.43263],width);
    await waitFor('document.querySelectorAll(".sound-group-item").length>1','overlapping point selector');
    const highIds=await evaluate('Array.from(document.querySelectorAll(".sound-group-item")).map(b=>b.dataset.soundPointId)');assert.deepEqual(highIds.slice().sort(),overlaps.slice().sort());
    await evaluate('document.querySelector(".filter-btn[data-cat=cultural]").click();true');
    assert.equal(await evaluate('Boolean(document.querySelector(".sound-group"))'),false);
    results.push({width,highZoomOverlaps:highIds.length,allOverlapsSelectable:true,filterClearsGroup:true});
    console.log(JSON.stringify({width,clusterCount:ids.length,playersOpened:ids.length,highZoomOverlaps:highIds.length}));
  }
  assert.equal(exceptions.length,0,JSON.stringify(exceptions));
  assert.equal(nativeAudioPlayed,true,'A native audio was played after selecting it from the group');
  writeFileSync(screenshotPath('validacion-navegador.json'),JSON.stringify({runtimeErrors:0,nativeAudioPlayed,results},null,2));
} finally {socket?.close();chrome.kill();}
