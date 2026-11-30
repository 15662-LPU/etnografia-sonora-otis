(function(root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PuntoCeroRecorder = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function(root) {
  'use strict';
  var MAX_BYTES = 100 * 1024 * 1024;
  var DB_NAME = 'punto-cero-audio-drafts-v1';

  function clock(seconds) {
    seconds = Math.max(0, Math.floor(seconds || 0));
    return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map(function(n) { return String(n).padStart(2, '0'); }).join(':');
  }
  function mimeType(Recorder) {
    var types = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm'];
    return types.find(function(type) { return Recorder.isTypeSupported && Recorder.isTypeSupported(type); }) || '';
  }
  function extension(type) {
    if (/mp4|m4a/i.test(type)) return 'm4a';
    if (/ogg/i.test(type)) return 'ogg';
    if (/webm/i.test(type)) return 'webm';
    if (/wav/i.test(type)) return 'wav';
    return 'audio';
  }
  function requestResult(request) {
    return new Promise(function(resolve, reject) { request.onsuccess = function() { resolve(request.result); }; request.onerror = function() { reject(request.error); }; });
  }
  function transactionDone(tx) {
    return new Promise(function(resolve, reject) {
      tx.oncomplete = function() { resolve(); };
      tx.onabort = tx.onerror = function() { reject(tx.error || new Error('No se pudo guardar el borrador local.')); };
    });
  }
  async function openDatabase() {
    if (!root.indexedDB) return null;
    var request = root.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = function() {
      var db = request.result;
      db.createObjectStore('sessions', { keyPath: 'id' });
      var chunks = db.createObjectStore('chunks', { keyPath: ['id', 'index'] });
      chunks.createIndex('session', 'id');
    };
    return requestResult(request);
  }
  async function storedChunks(db, id) {
    return requestResult(db.transaction('chunks').objectStore('chunks').index('session').getAll(id));
  }
  async function removeDraft(id) {
    var db = await openDatabase();
    if (!db) return;
    try {
      var tx = db.transaction(['sessions', 'chunks'], 'readwrite');
      var done = transactionDone(tx);
      tx.objectStore('sessions').delete(id);
      var cursor = tx.objectStore('chunks').index('session').openKeyCursor(id);
      cursor.onsuccess = function() { var c = cursor.result; if (c) { tx.objectStore('chunks').delete(c.primaryKey); c.continue(); } };
      await done;
    } finally { db.close(); }
  }
  async function listDrafts() {
    var db = await openDatabase();
    if (!db) return [];
    try { return (await requestResult(db.transaction('sessions').objectStore('sessions').getAll())).filter(function(s) { return s.bytes > 0; }); }
    finally { db.close(); }
  }
  async function recoverDraft(id) {
    var db = await openDatabase();
    if (!db) throw new Error('No hay almacenamiento local disponible.');
    try {
      var metadata = await requestResult(db.transaction('sessions').objectStore('sessions').get(id));
      if (!metadata) throw new Error('No se encontró el borrador.');
      var chunks = (await storedChunks(db, id)).sort(function(a, b) { return a.index - b.index; });
      return { id: id, blob: new Blob(chunks.map(function(c) { return c.blob; }), { type: metadata.mimeType }), duration: metadata.duration || (metadata.updatedAt - metadata.startedAt) / 1000, recovered: true };
    } finally { db.close(); }
  }

  function RecorderSession(options) {
    this.options = options || {};
    this.status = 'idle'; this.bytes = 0; this.sequence = 0;
    this.fallback = []; this.pending = Promise.resolve(); this.reason = null;
    this.id = root.crypto && root.crypto.randomUUID ? root.crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  }
  RecorderSession.prototype.elapsed = function() { return this.startedMono == null ? 0 : (performance.now() - this.startedMono) / 1000; };
  RecorderSession.prototype.notify = function(name, value) { if (this.options[name]) this.options[name](value, this); };
  RecorderSession.prototype.start = async function(stream) {
    if (this.status !== 'idle') throw new Error('La sesión ya fue iniciada.');
    this.status = 'starting';
    try {
      this.stream = stream || await root.navigator.mediaDevices.getUserMedia({ audio: true });
      try { this.db = await openDatabase(); } catch (error) { this.db = null; }
      if (this.reason) throw new Error('El inicio de la grabación fue cancelado.');
      if (!this.db) this.notify('onWarning', 'El borrador solo podrá conservarse mientras esta página permanezca abierta.');
      var Recorder = this.options.MediaRecorder || root.MediaRecorder;
      var type = mimeType(Recorder);
      this.recorder = new Recorder(this.stream, Object.assign({ audioBitsPerSecond: 64000 }, type ? { mimeType: type } : {}));
      this.startedAt = Date.now(); this.startedMono = performance.now();
      this.metadata = { id: this.id, startedAt: this.startedAt, updatedAt: this.startedAt, bytes: 0, mimeType: this.recorder.mimeType || type, status: 'recording' };
      var self = this;
      this.completion = new Promise(function(resolve, reject) { self.resolve = resolve; self.reject = reject; });
      this.recorder.addEventListener('dataavailable', function(event) {
        if (!event.data || !event.data.size) return;
        var chunk = { id: self.id, index: self.sequence++, blob: event.data };
        self.bytes += event.data.size;
        self.pending = self.pending.then(async function() {
          if (self.db) {
            try {
              var tx = self.db.transaction(['sessions', 'chunks'], 'readwrite');
              var done = transactionDone(tx);
              tx.objectStore('chunks').put(chunk);
              self.metadata.bytes = self.bytes; self.metadata.updatedAt = Date.now();
              tx.objectStore('sessions').put(self.metadata);
              await done;
              return;
            } catch (error) {
              self.notify('onWarning', 'Se agotó o falló el almacenamiento local. Se conservará el audio disponible para descargarlo.');
              self.stop('storage');
            }
          }
          self.fallback.push(chunk);
        });
        var limit = self.options.maxBytes || MAX_BYTES;
        if (self.bytes >= limit - Math.min(256 * 1024, limit / 20)) self.stop('size');
      });
      this.recorder.addEventListener('error', function(event) {
        self.notify('onWarning', 'La grabación se interrumpió. Se recuperará el audio registrado hasta la interrupción.');
        self.stop('interrupted');
      });
      this.recorder.addEventListener('stop', function() { self.finish(); });
      this.stream.getAudioTracks().forEach(function(track) {
        track.addEventListener('ended', function() { self.stop('interrupted'); }, { once: true });
      });
      this.recorder.start(1000);
      this.status = 'recording'; this.notify('onState', this.status);
      this.timer = root.setInterval(function() { self.notify('onProgress', { seconds: self.elapsed(), bytes: self.bytes }); }, 500);
      if (root.navigator && root.navigator.wakeLock) {
        root.navigator.wakeLock.request('screen').then(function(lock) { if (self.status === 'recording') self.wakeLock = lock; else lock.release(); }).catch(function() {});
      }
      return this;
    } catch (error) {
      this.cleanup(); this.status = 'error'; throw error;
    }
  };
  RecorderSession.prototype.stop = function(reason) {
    if (!this.reason) this.reason = reason || 'voluntary';
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.status = 'stopping'; this.notify('onState', this.status);
      this.recorder.stop();
    }
    return this.completion;
  };
  RecorderSession.prototype.finish = async function() {
    if (this.finishing) return;
    this.finishing = true;
    var duration = this.elapsed();
    root.clearInterval(this.timer);
    try {
      // The stop event follows the final dataavailable event. Await every write,
      // including that final fragment, before constructing the original container.
      await this.pending;
      var saved = this.db ? await storedChunks(this.db, this.id) : [];
      var parts = saved.concat(this.fallback).sort(function(a, b) { return a.index - b.index; });
      var type = this.recorder.mimeType || this.metadata.mimeType || (parts[0] && parts[0].blob.type) || 'audio/webm';
      var blob = new Blob(parts.map(function(c) { return c.blob; }), { type: type });
      if (blob.size !== this.bytes) throw new Error('La recuperación del audio no está completa. Conserva esta página abierta.');
      this.metadata.status = 'ready'; this.metadata.duration = duration; this.metadata.bytes = blob.size; this.metadata.mimeType = type;
      if (this.db) {
        try { var tx = this.db.transaction('sessions', 'readwrite'); var done = transactionDone(tx); tx.objectStore('sessions').put(this.metadata); await done; } catch (error) { /* The audio remains available in the result. */ }
      }
      this.status = 'ready';
      var result = { id: this.id, blob: blob, duration: duration, reason: this.reason || 'interrupted', mimeType: type, chunks: parts.length, persisted: Boolean(this.db) && this.fallback.length === 0, overLimit: blob.size > (this.options.maxBytes || MAX_BYTES) };
      this.result = result; this.resolve(result); this.notify('onComplete', result);
    } catch (error) { this.status = 'error'; this.reject(error); this.notify('onError', error); }
    finally { this.cleanup(); }
  };
  RecorderSession.prototype.cleanup = function() {
    root.clearInterval(this.timer);
    if (this.stream) this.stream.getTracks().forEach(function(track) { track.stop(); });
    if (this.wakeLock) this.wakeLock.release().catch(function() {});
    if (this.db) { this.db.close(); this.db = null; }
    this.fallback = [];
  };
  return { RecorderSession: RecorderSession, formatTime: clock, preferredMimeType: mimeType, extension: extension, maxBytes: MAX_BYTES, listDrafts: listDrafts, recoverDraft: recoverDraft, removeDraft: removeDraft };
});
