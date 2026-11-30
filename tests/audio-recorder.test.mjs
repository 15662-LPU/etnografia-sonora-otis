import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const require=createRequire(import.meta.url);
const {RecorderSession,formatTime,preferredMimeType,extension,maxBytes}=require('../audio-recorder.js');
function dataEvent(text){const e=new Event('dataavailable');Object.defineProperty(e,'data',{value:new Blob([text],{type:'audio/mp4'})});return e;}
class Recorder extends EventTarget {
 static isTypeSupported(type){return type==='audio/mp4;codecs=mp4a.40.2';}
 constructor(stream,options){super();this.state='inactive';this.mimeType=options.mimeType;}
 start(timeslice){this.timeslice=timeslice;this.state='recording';}
 stop(){assert.notEqual(this.state,'inactive');this.state='inactive';queueMicrotask(()=>{this.dispatchEvent(dataEvent('FINAL'));this.dispatchEvent(new Event('stop'));});}
 emit(text){this.dispatchEvent(dataEvent(text));}
}
function stream(){const track=new EventTarget();track.stop=()=>{track.stopped=true;};return {getAudioTracks:()=>[track],getTracks:()=>[track],track};}
test('ascending clock has no minute limit',()=>{
 for(const [seconds,expected] of [[0,'00:00:00'],[61,'00:01:01'],[300,'00:05:00'],[900,'00:15:00'],[1800,'00:30:00'],[3661,'01:01:01']])assert.equal(formatTime(seconds),expected);
});
test('native Safari MP4 and Android WebM retain correct file extensions',()=>{
 assert.equal(preferredMimeType(Recorder),'audio/mp4;codecs=mp4a.40.2');
 assert.equal(preferredMimeType({isTypeSupported:t=>t==='audio/webm;codecs=opus'}),'audio/webm;codecs=opus');
 assert.equal(extension('audio/mp4;codecs=mp4a.40.2'),'m4a');assert.equal(extension('audio/webm;codecs=opus'),'webm');assert.equal(extension('audio/ogg;codecs=opus'),'ogg');
});
test('final dataavailable fragment is included before the recording completes',async()=>{
 const input=stream();const session=new RecorderSession({MediaRecorder:Recorder});await session.start(input);
 assert.equal(session.recorder.timeslice,1000);session.recorder.emit('FIRST');session.recorder.emit('MIDDLE');
 const result=await session.stop();assert.equal(await result.blob.text(),'FIRSTMIDDLEFINAL');assert.equal(result.chunks,3);assert.equal(result.reason,'voluntary');assert.equal(input.track.stopped,true);
});
test('a technical size stop retains the final fragment without truncation',async()=>{
 const session=new RecorderSession({MediaRecorder:Recorder,maxBytes:4096});await session.start(stream());session.recorder.emit('A'.repeat(4000));
 const result=await session.completion;assert.equal(result.reason,'size');assert.equal(result.blob.size,4005);assert.ok((await result.blob.text()).endsWith('FINAL'));
});
test('a delayed oversized fragment remains recoverable rather than being sliced',async()=>{
 const session=new RecorderSession({MediaRecorder:Recorder,maxBytes:4096});await session.start(stream());session.recorder.emit('A'.repeat(6000));
 const result=await session.completion;assert.equal(result.blob.size,6005);assert.equal(result.overLimit,true);assert.equal(maxBytes,104857600);
});
test('a recording error retains all emitted data and the final fragment',async()=>{
 const session=new RecorderSession({MediaRecorder:Recorder});await session.start(stream());session.recorder.emit('RECOVER');session.recorder.dispatchEvent(new Event('error'));
 const result=await session.completion;assert.equal(result.reason,'interrupted');assert.equal(await result.blob.text(),'RECOVERFINAL');
});
test('recording setup failure releases the microphone',async()=>{
 class Failing extends Recorder{constructor(){throw Error('codec failure');}}
 const input=stream();const session=new RecorderSession({MediaRecorder:Failing});await assert.rejects(()=>session.start(input),/codec failure/);assert.equal(input.track.stopped,true);
});
test('withdrawing consent during recording setup cancels and releases the microphone',async()=>{
 const input=stream();const session=new RecorderSession({MediaRecorder:Recorder});
 const starting=session.start(input);session.stop('voluntary');
 await assert.rejects(starting,/cancelado/);assert.equal(input.track.stopped,true);assert.equal(session.recorder,undefined);
});
test('phone upload formats and the 100 MB limit are unchanged; public consent defaults to false',()=>{
 const page=readFileSync(new URL('../captura.html',import.meta.url),'utf8');
 assert.ok(page.includes("var MAX_AUDIO_BYTES = 100 * 1024 * 1024;"));
 assert.ok(page.includes("var ALLOWED_AUDIO_EXTENSIONS = ['mp3', 'm4a', 'wav', 'ogg'];"));
 assert.ok(page.includes("document.getElementById('consent-public').checked = false;"));
 assert.ok(!page.includes('elapsed >= 60'));assert.ok(!page.includes('convertRecordingToWavFile'));
 assert.ok(page.includes('TÓMATE EL TIEMPO QUE NECESITES'));
});
