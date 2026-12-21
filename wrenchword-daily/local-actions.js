// local-actions.js — WrenchWord Daily™ (Microsoft Store standalone edition, Mode A)
//
// On-device replacement for the original Muse artifact server
// (source artifact: wrenchword-daily, server/src/actions.ts + words.ts +
// schema.ts). The client POSTs {action, args} to ./actions and expects
// {data: <result>} (or {error: "..."} with status 400). This file loads
// before the app bundle, patches window.fetch, and answers every ./actions
// POST locally. All state persists in localStorage under the key
// "wrenchword-daily:v1". Non-action fetches pass through untouched.
//
// All 10 server actions are implemented with the same names, argument
// shapes, response shapes, and business rules:
//   getDailyState, submitDailyGuess, startPractice, submitPracticeGuess,
//   startAudienceSession, audienceHeartbeat, recordInstall,
//   getAudienceStats, getAudienceDaily, resetAudienceStats
//
// The daily word follows the server's own logic exactly — day index since
// the 2026-12-09 epoch (WrenchWord Day 1) into the ANSWERS pool, all day
// math in America/Chicago, new word at Chicago midnight. The word pools
// (212 ANSWERS + 146 EXTRA_GUESSES = the VALID_GUESSES union) are taken
// verbatim from the current server/src/words.ts.
//
// SEED: the live app's database could not be read by the prep agent (no
// artifact action access in the prep session; app.db is never read
// directly), so this edition seeds EMPTY — no daily/practice games and no
// audience rows — and the game starts from its normal fresh state. Any
// progress recorded only in the hosted app's server database does not
// carry into this edition. See submission-packet.md.
//
// DIFFERENCE vs. the original (flagged, inherent to an offline port): on
// the server the day's answer never left the machine until the game
// finished; locally the word pool and the deterministic date→word logic
// necessarily ship inside this file, so a determined user who reads this
// source could work out today's word. Gameplay, feedback, and responses
// are identical. Game/stats/audience data is per-device localStorage in
// this edition and never leaves the device.
(function () {
  "use strict";

  var STORAGE_KEY = "wrenchword-daily:v1";

  var ANSWERS = ["ANVIL", "ARBOR", "AUGER", "AXLES", "BEADS", "BELTS", "BENCH", "BEVEL", "BLADE", "BLEED", "BLOCK", "BOLTS", "BOOST", "BORES", "BRACE", "BRAKE", "BRASS", "BRUSH", "CABLE", "CHAIN", "CHALK", "CHASE", "CHOCK", "CHUCK", "CLAMP", "CLIPS", "COILS", "CRANE", "CRANK", "CRIMP", "CROWN", "CRUSH", "DEBUR", "DECAL", "DENTS", "DEPTH", "DISCS", "DOLLY", "DOWEL", "DRAIN", "DRILL", "DRIVE", "DRUMS", "DUCTS", "DWELL", "ELBOW", "EMERY", "EPOXY", "FILES", "FLAME", "FLARE", "FLATS", "FLINT", "FLOAT", "FLOOR", "FLUID", "FLUSH", "FLUTE", "FORGE", "FORKS", "FRAME", "FUELS", "FUMES", "FUSES", "GAUGE", "GEARS", "GLAND", "GLAZE", "GLOVE", "GOUGE", "GRADE", "GRATE", "GRIME", "GRIND", "GRIPS", "GROUT", "GUARD", "HACKS", "HEADS", "HEATS", "HEAVY", "HELIX", "HEXES", "HINGE", "HITCH", "HOIST", "HONES", "HOODS", "HOOKS", "HORNS", "HOSES", "IDLER", "IDLES", "INLAY", "INLET", "INSET", "JACKS", "JAMBS", "JIMMY", "JOINT", "JOLTS", "JUMPS", "KERFS", "KICKS", "KILNS", "KINKS", "KNOBS", "KNOCK", "KNOTS", "KNURL", "LABOR", "LAMPS", "LATCH", "LATHE", "LEADS", "LEAKS", "LEVER", "LIFTS", "LINER", "LINKS", "LOADS", "LOCKS", "LOOPS", "LOOSE", "LOUPE", "MOTOR", "MOUNT", "MUDDY", "NAILS", "NOTCH", "NUTTY", "OILER", "PAINT", "PANEL", "PARTS", "PASTE", "PATCH", "PAWLS", "PEDAL", "PEENS", "PHASE", "PICKS", "PIECE", "PILOT", "PINCH", "PIPES", "PIVOT", "PLIER", "PLUGS", "PLUMB", "PRESS", "PRIME", "PRONG", "PROPS", "PULLS", "PUMPS", "PUNCH", "PURGE", "QUART", "RACKS", "RAILS", "RAMPS", "RASPS", "RATIO", "REAMS", "REBAR", "RECON", "REELS", "REFIT", "REKEY", "RELAY", "REMAP", "RETAP", "RETIE", "RIVET", "ROBOT", "ROTOR", "ROUGH", "ROUTE", "SANDS", "SCALE", "SCANS", "SCARF", "SCOOP", "SCOPE", "SCORE", "SCREW", "SCRUB", "SCUFF", "SEALS", "SEAMS", "SEATS", "SEDAN", "SEEPS", "SEIZE", "SERVO", "SETUP", "SHAFT", "SHANK", "SHEAR", "SHIMS", "SHINE", "SHINS", "SHIPS", "SHOCK", "SHOED", "SHOES", "SHOPS", "SHORT", "SHOTS", "SHOVE", "SHRED"];
  var EXTRA_GUESSES = ["ABOUT", "ABOVE", "ACTOR", "ACUTE", "ADIEU", "ADMIT", "ADOPT", "ADORE", "ADULT", "AFTER", "AGAIN", "AGENT", "AGILE", "AGREE", "AHEAD", "AISLE", "ALARM", "ALBUM", "ALERT", "ALGAE", "ALIBI", "ALIEN", "ALIGN", "ALIKE", "ALIVE", "ALLAY", "ALLEY", "ALLOT", "ALLOW", "ALLOY", "ALOFT", "ALONE", "ALONG", "ALOUD", "ALPHA", "ALTAR", "ALTER", "AMASS", "AMAZE", "AMBER", "AMBLE", "AMEND", "AMIGO", "AMINO", "AMISS", "AMITY", "AMONG", "AMPLE", "AMPLY", "AMUSE", "ANGEL", "ANGER", "ANGLE", "ANGLO", "ANGRY", "ANGST", "ANIMA", "ANIME", "ANION", "ANISE", "ANKLE", "ANNAL", "ANNEX", "ANNOY", "ANNUL", "ANODE", "ANOLE", "ANTIC", "ANTES", "AUDIO", "AURAL", "AURAS", "CRATE", "EARTH", "HASTE", "HASTY", "HEARD", "HEARS", "HEART", "HEATH", "HEAVE", "IRATE", "LANES", "LEAST", "QUEUE", "RAISE", "SANER", "SLATE", "STARE", "STEAL", "TALES", "TEARY", "TEASE", "TRACE", "TRAIL", "TRAIN", "TRAIT", "TRIAL", "TRIBE", "TRICE", "TRICK", "TRIED", "TRIER", "TRIES", "TRIKE", "TRILL", "TRIMS", "TRINE", "TRIOS", "TRIPE", "TRIPS", "TRITE", "TROLL", "TROMP", "TRONA", "TRONE", "TROOP", "TROPE", "TROTH", "TROTS", "TROUT", "TROVE", "TROWS", "TROYS", "TRUCE", "TRUCK", "TRUED", "TRUER", "TRUES", "LITRE", "LORRY", "PINES", "SHIRT", "SHONE", "SHOOK", "SHOOT", "SHORE", "SHORN", "SHOUT", "SHOWN", "SHOWS", "SHOWY", "SHREW", "SHRUB", "SHRUG", "SHUCK"];
  var VALID_GUESSES = new Set(ANSWERS.concat(EXTRA_GUESSES));

  var MAX_GUESSES = 6;
  var WORD_LEN = 5;
  // WrenchWord Day 1: 2026-12-09 (America/Chicago).
  var EPOCH_DATE_KEY = "2026-12-09";
  var TZ = "America/Chicago";

  // -------------------------------------------------------------------------
  // State (replaces daily_games / practice_games / audience_sessions /
  // audience_installs tables)
  // -------------------------------------------------------------------------

  function freshState() {
    return {
      dailyGames: {},
      practiceGames: [],
      nextPracticeId: 1,
      audienceSessions: [],
      audienceInstalls: [],
    };
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          var base = freshState();
          for (var k in base) {
            if (parsed[k] === undefined) parsed[k] = base[k];
          }
          return parsed;
        }
      }
    } catch (e) {
      /* corrupted storage falls through to a fresh state */
    }
    return freshState();
  }

  var state = loadState();

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* quota: in-memory state stays authoritative for this session */
    }
  }

  // -------------------------------------------------------------------------
  // Date helpers (all day math in America/Chicago) — ported from actions.ts
  // -------------------------------------------------------------------------

  function chicagoNow() {
    var now = new Date();
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
    function get(type) {
      var p = parts.find(function (part) {
        return part.type === type;
      });
      return Number(p ? p.value : 0);
    }
    var y = get("year");
    var m = get("month");
    var d = get("day");
    var hh = get("hour") % 24;
    var mm = get("minute");
    var ss = get("second");
    var dateKey =
      y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    var secondsToNext = 86400 - (hh * 3600 + mm * 60 + ss);
    return { dateKey: dateKey, secondsToNext: secondsToNext };
  }

  function dayIndex(dateKey) {
    function toDays(key) {
      var p = key.split("-").map(Number);
      return Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000);
    }
    return toDays(dateKey) - toDays(EPOCH_DATE_KEY);
  }

  function shiftDateKey(dateKey, deltaDays) {
    var p = dateKey.split("-").map(Number);
    var t = new Date(Date.UTC(p[0], p[1] - 1, p[2]) + deltaDays * 86400000);
    var yy = t.getUTCFullYear();
    var mm = String(t.getUTCMonth() + 1).padStart(2, "0");
    var dd = String(t.getUTCDate()).padStart(2, "0");
    return yy + "-" + mm + "-" + dd;
  }

  function answerForDate(dateKey) {
    var idx =
      ((dayIndex(dateKey) % ANSWERS.length) + ANSWERS.length) % ANSWERS.length;
    return ANSWERS[idx] || "DRILL";
  }

  // -------------------------------------------------------------------------
  // Scoring / hard mode — ported line-for-line from actions.ts
  // -------------------------------------------------------------------------

  function scoreGuess(guess, answer) {
    var result = [];
    for (var k = 0; k < WORD_LEN; k++) result.push("absent");
    var remaining = new Map();
    for (var i = 0; i < WORD_LEN; i++) {
      var g = guess[i] || "";
      var a = answer[i] || "";
      if (g === a) {
        result[i] = "correct";
      } else {
        remaining.set(a, (remaining.get(a) || 0) + 1);
      }
    }
    for (var j = 0; j < WORD_LEN; j++) {
      if (result[j] === "correct") continue;
      var gj = guess[j] || "";
      var left = remaining.get(gj) || 0;
      if (left > 0) {
        result[j] = "present";
        remaining.set(gj, left - 1);
      }
    }
    return result;
  }

  function hardModeViolation(guess, priorGuesses, answer) {
    for (var p = 0; p < priorGuesses.length; p++) {
      var prior = priorGuesses[p];
      var fb = scoreGuess(prior, answer);
      for (var i = 0; i < WORD_LEN; i++) {
        if (fb[i] === "correct" && guess[i] !== prior[i]) {
          return (
            "Hard mode: " + prior[i] + " must stay in position " + (i + 1)
          );
        }
      }
      var needed = new Map();
      for (var j = 0; j < WORD_LEN; j++) {
        if (fb[j] === "correct" || fb[j] === "present") {
          var ch = prior[j] || "";
          needed.set(ch, (needed.get(ch) || 0) + 1);
        }
      }
      var entries = Array.from(needed.entries());
      for (var e = 0; e < entries.length; e++) {
        var letter = entries[e][0];
        var count = entries[e][1];
        var inGuess = guess.split("").filter(function (c) {
          return c === letter;
        }).length;
        if (inGuess < count) {
          return "Hard mode: guess must use the revealed " + letter;
        }
      }
    }
    return null;
  }

  function validateGuess(raw, priorGuesses, answer, hardMode) {
    if (typeof raw !== "string") {
      throw new Error("Guesses are five letters, A–Z only.");
    }
    var word = raw.toUpperCase().trim();
    if (!/^[A-Z]{5}$/.test(word)) {
      throw new Error("Guesses are five letters, A–Z only.");
    }
    if (!VALID_GUESSES.has(word)) {
      throw new Error("Not in the word list.");
    }
    if (priorGuesses.indexOf(word) !== -1) {
      throw new Error("You already tried that one.");
    }
    if (hardMode) {
      var violation = hardModeViolation(word, priorGuesses, answer);
      if (violation) throw new Error(violation);
    }
    return word;
  }

  function statusAfter(guesses, answer) {
    if (guesses[guesses.length - 1] === answer) return "won";
    if (guesses.length >= MAX_GUESSES) return "lost";
    return "playing";
  }

  // -------------------------------------------------------------------------
  // Stats, derived from finished daily games — ported from actions.ts
  // -------------------------------------------------------------------------

  function computeStats(todayKey) {
    var rows = Object.keys(state.dailyGames)
      .sort()
      .map(function (key) {
        return state.dailyGames[key];
      });
    var finished = rows.filter(function (r) {
      return r.status !== "playing";
    });
    var wins = finished.filter(function (r) {
      return r.status === "won";
    });
    var distribution = [0, 0, 0, 0, 0, 0];
    wins.forEach(function (row) {
      var slot = Math.min(row.guesses.length, MAX_GUESSES) - 1;
      if (slot >= 0) distribution[slot] = (distribution[slot] || 0) + 1;
    });

    var byDate = new Map(
      finished.map(function (r) {
        return [r.dateKey, r.status];
      }),
    );
    var cursor =
      byDate.get(todayKey) === "won" || byDate.get(todayKey) === "lost"
        ? todayKey
        : shiftDateKey(todayKey, -1);
    var currentStreak = 0;
    while (byDate.get(cursor) === "won") {
      currentStreak++;
      cursor = shiftDateKey(cursor, -1);
    }
    var maxStreak = 0;
    var run = 0;
    var prevKey = null;
    finished.forEach(function (row) {
      if (row.status === "won") {
        run =
          prevKey !== null && shiftDateKey(prevKey, 1) === row.dateKey
            ? run + 1
            : 1;
        maxStreak = Math.max(maxStreak, run);
      } else {
        run = 0;
      }
      prevKey = row.dateKey;
    });

    return {
      played: finished.length,
      wins: wins.length,
      winPct:
        finished.length === 0
          ? 0
          : Math.round((wins.length / finished.length) * 100),
      currentStreak: currentStreak,
      maxStreak: maxStreak,
      distribution: distribution,
    };
  }

  // -------------------------------------------------------------------------
  // Shared response shapes
  // -------------------------------------------------------------------------

  function loadDailyState() {
    var now = chicagoNow();
    var dateKey = now.dateKey;
    var answer = answerForDate(dateKey);
    var row = state.dailyGames[dateKey] || null;
    var guesses = row ? row.guesses : [];
    var status = row ? row.status : "playing";
    // Yesterday's recap (ported): previous day's word + outcome; null Day 1.
    var yesterday = null;
    if (dayIndex(dateKey) >= 1) {
      var yKey = shiftDateKey(dateKey, -1);
      var yRow = state.dailyGames[yKey] || null;
      yesterday = {
        puzzleNumber: dayIndex(yKey) + 1,
        answer: answerForDate(yKey),
        status: yRow ? yRow.status : null,
        guessCount: yRow ? yRow.guesses.length : 0,
      };
    }
    return {
      dateKey: dateKey,
      puzzleNumber: dayIndex(dateKey) + 1,
      guesses: guesses.map(function (word) {
        return { word: word, feedback: scoreGuess(word, answer) };
      }),
      status: status,
      hardMode: row ? !!row.hardMode : false,
      answer: status === "playing" ? null : answer,
      secondsToNext: now.secondsToNext,
      stats: computeStats(dateKey),
      yesterday: yesterday,
    };
  }

  function toPracticeState(row) {
    return {
      gameId: row.id,
      guesses: row.guesses.map(function (word) {
        return { word: word, feedback: scoreGuess(word, row.answer) };
      }),
      status: row.status,
      hardMode: !!row.hardMode,
      answer: row.status === "playing" ? null : row.answer,
    };
  }

  // -------------------------------------------------------------------------
  // Audience tracker — ported from actions.ts (Chicago-day buckets)
  // -------------------------------------------------------------------------

  function emptyBucket() {
    return {
      visitors: 0,
      visits: 0,
      installs: 0,
      totalSeconds: 0,
      avgSessionSeconds: 0,
    };
  }

  function bucketFrom(sessions, installs) {
    var totalSeconds = sessions.reduce(function (sum, s) {
      return sum + s.totalSeconds;
    }, 0);
    var visitors = new Set(
      sessions.map(function (s) {
        return s.visitorId;
      }),
    ).size;
    return {
      visitors: visitors,
      visits: sessions.length,
      installs: installs.length,
      totalSeconds: totalSeconds,
      avgSessionSeconds:
        sessions.length === 0
          ? 0
          : Math.round(totalSeconds / sessions.length),
    };
  }

  function loadAudienceStats() {
    var today = chicagoNow().dateKey;
    var yesterdayKey = shiftDateKey(today, -1);
    var last7Start = shiftDateKey(today, -6);
    var allSessions = state.audienceSessions;
    var allInstalls = state.audienceInstalls;
    function inRange(dayKey, from, to) {
      return dayKey >= from && dayKey <= to;
    }
    return {
      today: bucketFrom(
        allSessions.filter(function (s) { return s.dayKey === today; }),
        allInstalls.filter(function (i) { return i.dayKey === today; }),
      ),
      yesterday: bucketFrom(
        allSessions.filter(function (s) { return s.dayKey === yesterdayKey; }),
        allInstalls.filter(function (i) { return i.dayKey === yesterdayKey; }),
      ),
      last7Days: bucketFrom(
        allSessions.filter(function (s) { return inRange(s.dayKey, last7Start, today); }),
        allInstalls.filter(function (i) { return inRange(i.dayKey, last7Start, today); }),
      ),
      allTime: bucketFrom(allSessions, allInstalls),
    };
  }

  function loadAudienceDaily() {
    var today = chicagoNow().dateKey;
    var days = [];
    for (var back = 29; back >= 0; back--) {
      (function (day) {
        var daySessions = state.audienceSessions.filter(function (s) {
          return s.dayKey === day;
        });
        days.push({
          day: day,
          visitors: new Set(
            daySessions.map(function (s) { return s.visitorId; }),
          ).size,
          visits: daySessions.length,
          installs: state.audienceInstalls.filter(function (i) {
            return i.dayKey === day;
          }).length,
          totalSeconds: daySessions.reduce(function (sum, s) {
            return sum + s.totalSeconds;
          }, 0),
        });
      })(shiftDateKey(today, -back));
    }
    return { days: days };
  }

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------

  var handlers = {
    getDailyState: function () {
      return loadDailyState();
    },

    submitDailyGuess: function (args) {
      var dateKey = chicagoNow().dateKey;
      var answer = answerForDate(dateKey);
      var row = state.dailyGames[dateKey] || null;
      if (row && row.status !== "playing") {
        throw new Error("Today's puzzle is already finished.");
      }
      var prior = row ? row.guesses : [];
      var hardMode = row ? !!row.hardMode : !!args.hardMode;
      var word = validateGuess(args.word, prior, answer, hardMode);
      var guesses = prior.concat([word]);
      var status = statusAfter(guesses, answer);
      state.dailyGames[dateKey] = {
        dateKey: dateKey,
        answer: answer,
        guesses: guesses,
        status: status,
        hardMode: hardMode,
      };
      saveState();
      return loadDailyState();
    },

    startPractice: function (args) {
      var answer =
        ANSWERS[Math.floor(Math.random() * ANSWERS.length)] || "DRILL";
      var row = {
        id: state.nextPracticeId++,
        answer: answer,
        guesses: [],
        status: "playing",
        hardMode: !!(args && args.hardMode),
      };
      state.practiceGames.push(row);
      saveState();
      return toPracticeState(row);
    },

    submitPracticeGuess: function (args) {
      var row =
        state.practiceGames.find(function (g) {
          return g.id === args.gameId;
        }) || null;
      if (!row) throw new Error("Practice game not found.");
      if (row.status !== "playing") {
        throw new Error("That practice game is already finished.");
      }
      var word = validateGuess(args.word, row.guesses, row.answer, !!row.hardMode);
      row.guesses = row.guesses.concat([word]);
      row.status = statusAfter(row.guesses, row.answer);
      saveState();
      return toPracticeState(row);
    },

    startAudienceSession: function (args) {
      var visitorId =
        typeof args.visitorId === "string" ? args.visitorId.trim() : "";
      if (visitorId.length < 1 || visitorId.length > 128) {
        throw new Error("visitorId: invalid (length must be 1-128)");
      }
      var sessionId =
        window.crypto && crypto.randomUUID
          ? crypto.randomUUID()
          : "s-" + Date.now() + "-" + Math.random().toString(36).slice(2);
      state.audienceSessions.push({
        id: sessionId,
        visitorId: visitorId,
        dayKey: chicagoNow().dateKey,
        totalSeconds: 0,
      });
      saveState();
      return { sessionId: sessionId };
    },

    audienceHeartbeat: function (args) {
      var sessionId =
        typeof args.sessionId === "string" ? args.sessionId.trim() : "";
      if (sessionId.length < 1 || sessionId.length > 128) {
        throw new Error("sessionId: invalid (length must be 1-128)");
      }
      if (
        typeof args.seconds !== "number" ||
        !Number.isInteger(args.seconds) ||
        args.seconds < 0 ||
        args.seconds > 86400 * 31
      ) {
        throw new Error("seconds: invalid (must be an integer 0-2678400)");
      }
      state.audienceSessions.forEach(function (s) {
        if (s.id === sessionId) {
          s.totalSeconds = Math.max(s.totalSeconds, args.seconds);
        }
      });
      saveState();
      return { ok: true };
    },

    recordInstall: function () {
      state.audienceInstalls.push({ dayKey: chicagoNow().dateKey });
      saveState();
      return { ok: true };
    },

    getAudienceStats: function () {
      return loadAudienceStats();
    },

    getAudienceDaily: function () {
      return loadAudienceDaily();
    },

    resetAudienceStats: function () {
      state.audienceSessions = [];
      state.audienceInstalls = [];
      saveState();
      return { ok: true };
    },
  };

  // -------------------------------------------------------------------------
  // Fetch interception (same wire format as the original server endpoint)
  // -------------------------------------------------------------------------

  var originalFetch = window.fetch.bind(window);

  function isActionsUrl(url) {
    return String(url).split(/[?#]/)[0].endsWith("actions");
  }

  window.fetch = function (input, init) {
    var url =
      typeof input === "string" ? input : input && input.url ? input.url : "";
    if (!isActionsUrl(url)) {
      return originalFetch(input, init);
    }
    return (async function () {
      try {
        var rawBody =
          init && typeof init.body === "string"
            ? init.body
            : input && typeof input.text === "function"
              ? await input.clone().text()
              : "";
        var payload = JSON.parse(rawBody || "{}");
        var handler = handlers[payload.action];
        if (!handler) throw new Error("Unknown action: " + payload.action);
        var result = await handler(payload.args || {});
        return new Response(JSON.stringify({ data: result }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      } catch (err) {
        return new Response(
          JSON.stringify({
            error: err && err.message ? err.message : String(err),
          }),
          { status: 400, headers: { "content-type": "application/json" } },
        );
      }
    })();
  };
})();
