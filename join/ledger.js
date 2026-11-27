/* Evolve.AI // Join — the run ledger.
   One signed record per assessment run, kept in localStorage and rewritten on every event
   (each quiz answer, each death, the clock every second, and when the page is left).
   - Reloading never loses progress: pages resume from the record.
   - Reloading to escape is penalised by the pages (an open question counts as wrong, an abandoned level as a death).
   - Any edit to the stored record breaks its signature and the run is flagged as tampered (scored 0).
   - Attempts are counted across runs.
   Limits: this is all client-side. Someone who reads this file can forge a record, and wiping site data
   resets the attempt counter. A record that truly cannot be rigged has to live on a server. */
(function () {
  "use strict";
  var KEY = "evo.ledger", ATT = "evo.attempts";
  var PEPPER = [69, 86, 79, 76, 86, 69, 47, 102, 105, 108, 101, 45, 48, 48, 53, 47, 108, 101, 100, 103, 101, 114]
    .map(function (c) { return String.fromCharCode(c); }).join("");

  function fnv(s, h) {
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function digest(s, salt) {
    var a = fnv(PEPPER + s + salt, 2166136261), b = fnv(salt + s + PEPPER, 3735928559);
    var c = fnv(String(a) + "|" + String(b) + s.length, 2654435761);
    return a.toString(16) + b.toString(16) + c.toString(16);
  }
  function sign(d) { return digest(JSON.stringify(d), String(d.run || "")); }

  function rawRead() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    try {
      var o = JSON.parse(raw);
      if (o && o.d && o.s === sign(o.d)) return o.d;
      var d = (o && o.d && typeof o.d === "object") ? o.d : {};
      d.tampered = true;
      return d;
    } catch (e) { return { tampered: true, run: "x" }; }
  }
  function write(d) {
    d.seq = (d.seq || 0) + 1;
    d.at = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify({ d: d, s: sign(d) })); } catch (e) {}
    return d;
  }

  // attempt counter, signed on its own so it survives between runs
  function readAttempts() {
    try {
      var o = JSON.parse(localStorage.getItem(ATT) || "null");
      if (o && typeof o.n === "number" && o.s === digest("n" + o.n, "attempts")) return o.n;
    } catch (e) {}
    return 0;
  }
  function writeAttempts(n) {
    try { localStorage.setItem(ATT, JSON.stringify({ n: n, s: digest("n" + n, "attempts") })); } catch (e) {}
  }

  function newRunId() {
    var a = new Uint32Array(2);
    (window.crypto && crypto.getRandomValues) ? crypto.getRandomValues(a) : (a[0] = Math.random() * 4e9, a[1] = Date.now());
    return a[0].toString(36) + a[1].toString(36);
  }

  window.EVO_LEDGER = {
    // current run record, or null; a record whose signature fails comes back with tampered: true
    get: function () {
      var d = rawRead();
      if (d && d.tampered && !d._flagged) { d._flagged = true; write(d); }   // re-sign so the flag sticks
      return d;
    },
    // begin a new run (a new attempt)
    start: function () {
      var n = readAttempts() + 1;
      writeAttempts(n);
      return write({
        v: 1, run: newRunId(), attempt: n, started: Date.now(), stage: 1, finished: false, tampered: false,
        quiz: { i: 0, correct: 0, open: -1, log: [], score: 0, reloads: 0 },
        l2: { deaths: 0, steps: 0, levels: { m1: 0, m2: 0, m3: 0 }, inLevel: false, done: false, score: 0, reloads: 0 }
      });
    },
    // read-modify-write; returns the updated record, or null if there is no run
    update: function (fn) {
      var d = this.get();
      if (!d) return null;
      fn(d);
      return write(d);
    }
  };
})();
