import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import test from 'node:test';

const root=new URL('../',import.meta.url);
const source=readFileSync(new URL('map-core.js',root),'utf8');
const baseline=execFileSync('git',['show','070a2d6:map-core.js'],{cwd:fileURLToPath(root),encoding:'utf8'});
const html=readFileSync(new URL('index.html',root),'utf8');
const array=s=>s.match(/var SOUND_POINTS = (\[.*?\n\]);/s)[1];
const original=JSON.parse(JSON.stringify(vm.runInNewContext(array(baseline))));
const points=JSON.parse(JSON.stringify(vm.runInNewContext(array(source))));
const plain=x=>JSON.parse(JSON.stringify(x));
function harness(text,names,extra={}){
  const context=vm.createContext({window:{},console:{warn(){}},SUPABASE_BUCKET:'testimonios-audio',MEDIA_POINT_COLOR:'#58a6ff',CITIZEN_POINT_COLOR:'#a66a3f',...extra});
  for(const name of names){
    const start=text.indexOf('function '+name+'(');assert.ok(start>=0,name);
    const end=text.indexOf('\n}',start)+2;vm.runInContext(text.slice(start,end),context);
  }
  return context;
}

test('all 70 original records, including historical categories, remain byte-for-byte intact',()=>{
  assert.equal(points.length,70);assert.deepEqual(points,original);assert.equal(array(source),array(baseline));
});

test('approved testimonies keep every original field except the removed automatic category',()=>{
  const rows=JSON.parse(readFileSync(new URL('tests/fixtures/approved-audio-20261014.json',root),'utf8'));
  const manifest=JSON.parse(readFileSync(new URL('data/audio-fingerprints.json',root),'utf8'));
  const names=['normalizeAudioPath','normalizeSoundKey','getSoundPieceKey','dedupeSoundPoints','publicLocation','publicCoordinateOrNull','approvedRowToPoint'];
  const before=harness(baseline,names);const after=harness(source,names);
  const build=ctx=>ctx.dedupeSoundPoints(rows.map(row=>{
    const proof=manifest.files[(row.audio_bucket||'testimonios-audio')+'/'+row.audio_path];
    return ctx.approvedRowToPoint({...row,_verified_audio_sha256:proof?.sha256});
  }).filter(Boolean));
  const old=plain(build(before));const current=plain(build(after));
  assert.equal(old.length,19);assert.equal(current.length,19);
  for(const p of old)delete p.category;
  assert.deepEqual(current,old);assert.ok(current.every(p=>!Object.hasOwn(p,'category')));
  assert.equal(points.length+current.length,89);
});

test('colors follow documented provenance and ignore historical thematic categories',()=>{
  const ctx=harness(source,['getSourceTypeKey','getNarrativePointColor','pointsToGeoJSON']);
  const citizen={...points[0],id:'citizen-test',source_type:'citizen_submission',category:'anything'};
  const features=plain(ctx.pointsToGeoJSON([...points,citizen])).features;
  assert.ok(features.slice(0,70).every(f=>f.properties.color==='#58a6ff'));
  assert.equal(features.at(-1).properties.color,'#a66a3f');
  for(const p of [{origin:'participacion_ciudadana'},{source:'supabase'},{source_type:'citizen_submission'}])assert.equal(ctx.getNarrativePointColor(p),'#a66a3f');
  assert.ok(features.every(f=>!Object.hasOwn(f.properties,'category')));
  assert.deepEqual(features.slice(0,70).map(f=>f.geometry.coordinates),points.map(p=>p.coords));
});

test('there are no category controls, legacy category classifiers, or category color lookups',()=>{
  for(const selector of ['data-cat=','id="mob-cat-sel"','id="mobile-category-filters"','id="f-category"','id="sp-cats"','id="legend"'])assert.ok(!html.includes(selector),selector);
  for(const token of ['CATEGORIES','activeCategory','p.category','category: \'cultural\'','cat.color','cat.label','cat.emoji'])assert.ok(!source.includes(token),token);
  for(const id of ['all-points','route-toggle','importance-toggle','search-input','btn-export','btn-fit'])assert.ok(html.includes('id="'+id+'"'),id);
});

test('Punto Cero, its coordinates, the hurricane track, and the narrative route are unchanged',()=>{
  assert.deepEqual(points.find(p=>p.id===28),original.find(p=>p.id===28));
  const route=s=>s.match(/var NARRATIVE_ROUTE = \[.*?\n\];/s)[0];
  assert.equal(route(source),route(baseline));
  const track=s=>s.slice(s.indexOf('(function initOtisTrack()'));
  assert.equal(track(source),track(baseline));
});
