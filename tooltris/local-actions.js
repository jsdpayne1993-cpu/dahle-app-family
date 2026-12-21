/* Tooltris™ — standalone (Mode A) local action layer.
   Replaces the server action endpoint with an on-device implementation:
   the same action names, arguments, response shapes, and business rules
   as the original server, with data kept in this browser's localStorage.
   The Tooltris game itself was always fully client-side (its records and
   daily-goal counters live in the app's own localStorage keys, unchanged);
   the only server actions in the original are the six audience-tracker
   actions ported below. Seed: the live app's audience tables were empty
   at rebuild time (production audience tables start at zero by design),
   so this edition seeds empty tables, exactly like a first run of the
   original. In this edition the audience counters are per-device local
   storage — they never leave the device and are not aggregated across
   players the way the hosted edition's server-side counters were. */
(function () {
  "use strict";
  var LS_KEY = "tooltris-db-v1";
  var SEED = {"audience_sessions":[],"audience_installs":[]};
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var parsed = JSON.parse(raw); if (parsed && typeof parsed === "object") return parsed; }
    } catch (e) {}
    var fresh = clone(SEED);
    save(fresh);
    return fresh;
  }
  function save(db) { try { localStorage.setItem(LS_KEY, JSON.stringify(db)); } catch (e) {} }
  var DB = load();
  if (!Array.isArray(DB.audience_sessions)) DB.audience_sessions = [];
  if (!Array.isArray(DB.audience_installs)) DB.audience_installs = [];

  /* America/Chicago calendar day (YYYY-MM-DD) for an instant — mirrors server. */
  function chicagoDayOf(date) {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ""; };
    return get("year") + "-" + get("month") + "-" + get("day");
  }
  /* Shift a YYYY-MM-DD day string by whole days (UTC math on the date fields). */
  function shiftDay(day, delta) {
    var f = day.split("-").map(Number);
    var dt = new Date(Date.UTC(f[0], f[1] - 1, f[2]));
    dt.setUTCDate(dt.getUTCDate() + delta);
    var mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
    var dd = String(dt.getUTCDate()).padStart(2, "0");
    return dt.getUTCFullYear() + "-" + mm + "-" + dd;
  }

  function summarize(inRange) {
    var visitorSet = {};
    var visitors = 0, visits = 0, totalSeconds = 0;
    DB.audience_sessions.forEach(function (s) {
      if (!inRange(s.day)) return;
      if (!visitorSet[s.visitor_id]) { visitorSet[s.visitor_id] = true; visitors += 1; }
      visits += 1; totalSeconds += s.seconds;
    });
    var installs = 0;
    DB.audience_installs.forEach(function (r) {
      if (inRange(r.day)) installs += r.installs;
    });
    return { visitors: visitors, visits: visits, installs: installs, totalSeconds: totalSeconds, avgSessionSeconds: visits ? totalSeconds / visits : 0 };
  }

  function reqStr(v, name, min, max) {
    if (typeof v !== "string" || v.length < min || v.length > max) throw new Error(name + ": invalid string (length must be " + min + "-" + max + ")");
    return v;
  }

  var Actions = {
    startAudienceSession: function (args) {
      reqStr(args.visitorId, "visitorId", 1, 200);
      var sessionId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "s-" + Date.now() + "-" + Math.random().toString(36).slice(2);
      DB.audience_sessions.push({ session_id: sessionId, visitor_id: args.visitorId, day: chicagoDayOf(new Date()), seconds: 0 });
      return { sessionId: sessionId };
    },
    audienceHeartbeat: function (args) {
      reqStr(args.sessionId, "sessionId", 1, 200);
      if (typeof args.seconds !== "number" || !Number.isInteger(args.seconds) || args.seconds < 0 || args.seconds > 100000000) throw new Error("seconds: invalid (must be an integer 0-100000000)");
      var row = DB.audience_sessions.find(function (r) { return r.session_id === args.sessionId; });
      if (row) row.seconds = Math.max(row.seconds, args.seconds);
      return { ok: true };
    },
    recordInstall: function () {
      var day = chicagoDayOf(new Date());
      var row = DB.audience_installs.find(function (r) { return r.day === day; });
      if (row) row.installs += 1; else DB.audience_installs.push({ day: day, installs: 1 });
      return { ok: true };
    },
    getAudienceStats: function () {
      var today = chicagoDayOf(new Date());
      var yesterday = shiftDay(today, -1);
      var sevenStart = shiftDay(today, -6);
      return {
        today: summarize(function (d) { return d === today; }),
        yesterday: summarize(function (d) { return d === yesterday; }),
        last7Days: summarize(function (d) { return d >= sevenStart && d <= today; }),
        allTime: summarize(function () { return true; }),
      };
    },
    getAudienceDaily: function () {
      var today = chicagoDayOf(new Date());
      var days = [];
      for (var i = 29; i >= 0; i--) {
        (function (day) {
          var b = summarize(function (d) { return d === day; });
          days.push({ day: day, visitors: b.visitors, visits: b.visits, installs: b.installs, totalSeconds: b.totalSeconds });
        })(shiftDay(today, -i));
      }
      return { days: days };
    },
    resetAudienceStats: function () {
      DB.audience_sessions = []; DB.audience_installs = [];
      return { ok: true };
    },
  };

  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = "";
    try { url = typeof input === "string" ? input : (input && input.url) || ""; } catch (e) {}
    if (/\/actions([?#].*)?$/.test(url)) {
      return (async function () {
        var payload = {};
        try {
          if (init && typeof init.body === "string") payload = JSON.parse(init.body);
          else if (input && typeof input.clone === "function") payload = JSON.parse(await input.clone().text());
        } catch (e) {}
        var name = payload.action, args = payload.args || {};
        try {
          var fn = Actions[name];
          if (!fn) throw new Error("unknown action: " + name);
          var data = await fn(args);
          save(DB);
          return new Response(JSON.stringify({ data: data }), { status: 200, headers: { "content-type": "application/json" } });
        } catch (err) {
          return new Response(JSON.stringify({ error: String((err && err.message) || err) }), { status: 200, headers: { "content-type": "application/json" } });
        }
      })();
    }
    return origFetch(input, init);
  };
})();
