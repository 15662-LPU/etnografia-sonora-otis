import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const baseUrl = process.argv[2] || 'http://127.0.0.1:8765/';
const port = Number(process.env.CDP_PORT || 9851);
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



 const root=new URL('../',import.meta.url);
 const fixture=JSON.parse(readFileSync(new URL('tests/fixtures/approved-audio-20261014.json',root),'utf8'));
 const fingerprints=JSON.parse(readFileSync(new URL('data/audio-fingerprints.json',root),'utf8'));
 const output=process.env.UNCLASSIFIED_AUDIT_DIR || join(process.cwd(),'output','unclassified-corpus');mkdirSync(output,{recursive:true});
 const baselineUrl=process.argv[3];const results=[];
 const init=`(()=>{const fetchOriginal=window.fetch.bind(window);window.fetch=(resource,options)=>{const url=String(resource?.url||resource);if(url.includes('/rest/v1/approved_testimonies_public'))return Promise.resolve(new Response(JSON.stringify(${JSON.stringify(fixture)}),{status:200,headers:{'Content-Type':'application/json'}}));if(url.includes('data/audio-fingerprints.json'))return Promise.resolve(new Response(JSON.stringify(${JSON.stringify(fingerprints)}),{status:200,headers:{'Content-Type':'application/json'}}));if(url.includes('/rest/v1/')&&options?.method==='POST')return Promise.resolve(new Response('{}',{status:201,headers:{'Content-Type':'application/json'}}));return fetchOriginal(resource,options);};try{localStorage.setItem('puntoCeroOnboardingSeen','true')}catch(e){};})()`;
 await send('Page.addScriptToEvaluateOnNewDocument',{source:init},sessionId);
 await send('Network.setBypassServiceWorker',{bypass:true},sessionId);
 await send('Network.setBlockedURLs',{urls:['https://open.spotify.com/embed/*']},sessionId);
 for(const width of [1280,390]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<768},sessionId);
  const snapshots={};
  for(const [phase,url] of (baselineUrl?[['before',baselineUrl],['after',baseUrl]]:[['after',baseUrl]])){
   await send('Page.navigate',{url},sessionId);await waitFor('Boolean(document.querySelector("#cover-enter"))','entry');await evaluate('document.querySelector("#cover-enter").click();true');
   await waitFor('Boolean(window.PUNTO_CERO_APPROVED_TESTIMONIES?.length===19 && window.puntoCeroMap?.getSource("sounds"))','deterministic corpus');
   await waitFor('document.querySelectorAll(".point-item").length===89','all records');
   snapshots[phase]=await evaluate('(()=>{const data=window.puntoCeroMap.getSource("sounds").serialize().data;return {rows:document.querySelectorAll(".point-item").length,features:data.features.map(f=>({id:f.properties.id,coords:f.geometry.coordinates})).sort((a,b)=>String(a.id).localeCompare(String(b.id))),colors:[...new Set(data.features.map(f=>f.properties.color))],pcMarker:!!document.querySelector(".pc-marker")};})()');
   assert.equal(snapshots[phase].rows,89);assert.equal(snapshots[phase].features.length,88);assert.equal(snapshots[phase].pcMarker,true);
   if(phase==='before')continue;
   assert.deepEqual(snapshots.after.colors,['#58a6ff','#a66a3f']);
   const ui=await evaluate('({removed:!document.querySelector("[data-cat],#mob-cat-sel,#mobile-category-filters,#f-category,#sp-cats,#legend,.ip-cats"),controls:["all-points","route-toggle","importance-toggle","search-input","btn-fit","btn-export"].every(id=>!!document.getElementById(id)),dots:[...new Set(Array.from(document.querySelectorAll(".point-dot")).map(e=>getComputedStyle(e).backgroundColor))],markerColor:puntoCeroMap.getPaintProperty("unclustered-point","circle-color"),clusterColor:puntoCeroMap.getPaintProperty("clusters","circle-color")})');
   assert.equal(ui.removed,true);assert.equal(ui.controls,true);assert.deepEqual(ui.dots,['rgb(88, 166, 255)','rgb(166, 106, 63)']);assert.deepEqual(ui.markerColor,['get','color']);assert.equal(ui.clusterColor[2],'#a66a3f');assert.equal(ui.clusterColor[3],'#58a6ff');
   assert.equal(await evaluate('window.puntoCeroMap.getSource("sounds").serialize().data.features.every(f=>f.properties.color===(f.properties.source_type==="citizen_submission"?"#a66a3f":"#58a6ff"))'),true);
   assert.equal(await evaluate('getComputedStyle(document.querySelector("#content-legend .origin-dot.citizen")).backgroundColor'),'rgb(166, 106, 63)');
   for(const id of [1,2,5,8,15,28,33,70,74]){
    await evaluate(`document.querySelector('.point-item[data-id="${id}"]').click();window.puntoCeroMap.stop();true`);
    const selector=width<768?'#audio-sheet-body':'.maplibregl-popup-content';
    const card=await evaluate(`(()=>{const e=document.querySelector('${selector}');return {player:!!e.querySelector('audio,iframe'),categoryLabel:!!e.querySelector('.popup-category,.tt-cat,.mobile-point-kicker'),title:!!e.querySelector('.popup-title,.mobile-sheet-title'),overflow:document.documentElement.scrollWidth>innerWidth};})()`);
    assert.equal(card.player,true,'player '+id);assert.equal(card.categoryLabel,false);assert.equal(card.title,true);assert.equal(card.overflow,false);
    await evaluate('window.closeCurrentPopup();true');
   }
   const input=width<768?'mob-search-inp':'search-input';
   await evaluate(`(()=>{const e=document.getElementById('${input}');e.value='Otis y los millones perdidos';e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
   assert.deepEqual(await evaluate('Array.from(document.querySelectorAll(".point-item")).map(e=>e.dataset.id)'),['74']);
   await evaluate(`(()=>{const e=document.getElementById('${input}');e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
   assert.equal(await evaluate('document.querySelectorAll(".point-item").length'),89);
   await evaluate('document.getElementById("importance-toggle").click();true');
   const important=await evaluate('document.querySelectorAll(".point-item").length');assert.ok(important>0&&important<89);
   await evaluate('document.getElementById("all-points").click();window.puntoCeroMap.stop();true');assert.equal(await evaluate('document.querySelectorAll(".point-item").length'),89);
   await evaluate('document.getElementById("route-toggle").click();window.puntoCeroMap.stop();true');assert.equal(await evaluate('Boolean(window.puntoCeroMap.getLayer("route-line"))'),true);
   await evaluate('document.getElementById("all-points").click();window.puntoCeroMap.stop();true');assert.equal(await evaluate('Boolean(window.puntoCeroMap.getLayer("route-line"))'),false);
   if(width<768){await evaluate('document.getElementById("mobile-filters-btn").click();true');assert.equal(await evaluate('document.querySelectorAll("#mobile-filter-panel [data-cat]").length'),0);await evaluate('document.getElementById("mobile-list-btn").click();true');}
   await evaluate('window.closeCurrentPopup();window.puntoCeroMap.jumpTo({center:[-99.88,16.87],zoom:10});true');await sleep(450);
   const clusters=await evaluate('(async()=>{const map=window.puntoCeroMap,source=map.getSource("sounds"),seen=new Set(),results=[];for(const f of map.queryRenderedFeatures({layers:["clusters"]})){const id=f.properties.cluster_id;if(seen.has(id))continue;seen.add(id);const leaves=await source.getClusterLeaves(id,f.properties.point_count,0);results.push({reported:f.properties.citizen_count,actual:leaves.filter(p=>p.properties.source_type==="citizen_submission").length,total:leaves.length});}return results;})()');
   assert.ok(clusters.length>0);for(const c of clusters)assert.equal(c.reported,c.actual);
   const shot=await send('Page.captureScreenshot',{format:'png'},sessionId);writeFileSync(join(output,'vista-'+width+'.png'),Buffer.from(shot.data,'base64'));
  }
  if(baselineUrl){assert.equal(snapshots.before.rows,snapshots.after.rows);assert.deepEqual(snapshots.before.features,snapshots.after.features);}
  results.push({width,...snapshots,search:true,keyPoints:true,allResetsRoute:true,playersChecked:9,noCategoryControls:true,provenanceColors:true});
  console.log(JSON.stringify({width,rows:snapshots.after.rows,coordinatesUnchanged:true,noCategoryControls:true,provenanceColors:true}));
 }
 assert.equal(exceptions.length,0,JSON.stringify(exceptions));writeFileSync(join(output,'validacion-interfaz.json'),JSON.stringify({runtimeErrors:0,fixtureApproved:19,results},null,2));
} finally {socket?.close();chrome.kill();}
