/* Houston Contractor Job Board™ (Contractor Job Board - Houston) — standalone
   (Mode A) local action layer.
   Replaces the server action endpoint with an on-device implementation:
   all 27 server actions (seedContractors, registerAccount, login, logout,
   getMe, listContractors, listJobs, postJob, submitBid, listBidsForJob,
   registerContractor, completeJob, getPayoutSettings,
   adminUpdatePayoutSettings, adminListUsers, adminDeleteJob, adminDeleteBid,
   adminDeleteContractor, adminSetJobStatus, adminDeleteUser,
   adminToggleAdmin, startAudienceSession, audienceHeartbeat, recordInstall,
   getAudienceStats, getAudienceDaily, resetAudienceStats) with the same
   names, arguments, response shapes, validation limits, and business rules
   as the original server (server/src/actions.ts) — including the server's
   exact error and bid-privacy messages, its password hash, its contractor
   rank-score formula, and the America/Chicago audience-tracker day math —
   with all data kept in this browser's local storage
   (key `contractor-job-board-houston-db-v1`).
   SEED: this edition seeds exactly what the server's own seedContractors
   action inserts on an empty board — the 7 public Houston contractors from
   the server source (Google-review data via BestInHood, Aug 2026) and the
   3 SAMPLE jobs — plus the server's default $10/month payout designation
   (Ty's CashApp, $tyedyeneverdies). Users, bids, and audience tables seed
   EMPTY: the prep agent could not invoke the live app's actions, so any
   real accounts, real (non-sample) jobs, or bids created in the hosted app
   since launch are NOT carried over and could not be verified (see the
   submission packet's seed-verification flag).
   IMPORTANT EDITION DIFFERENCES: in the original hosted edition, the board
   is shared — accounts, jobs, and private bids live on the app's server, so
   a job posted by one user is visible to every other user and bids reach
   the poster. In this standalone edition everything is stored ONLY on this
   device: accounts are local to this device, a job posted here is visible
   only here, and a bid placed here reaches no one. The bid-privacy rules
   are unchanged, applied within this device's local data. No admin account
   is seeded (the hosted edition's admin is a flag on Jack's live account,
   which is not reproduced), so the Admin tab and payout-settings editor do
   not appear in this edition until an admin exists locally — none can be
   created from inside the app, exactly as on the server, where admin is
   never granted from registration data. */
(function () {
  "use strict";
  var LS_KEY = "contractor-job-board-houston-db-v1";

  var SOURCE_URL = "https://www.bestinhood.com/houston/home-maintenance-and-repair/best-handyman-in-houston/";
  var SOURCE_LABEL = "Google reviews via BestInHood — updated Aug 2026";

  var SEED_CONTRACTORS = [
    { name: "Ace Handyman Services Central Houston", trades: "Remodeling, flooring, painting, tile, general repairs", area: "Central Houston / Galleria", address: "550 Post Oak Blvd Ste 402, Houston, TX 77027", phone: "+1 346-595-9441", googleRating: 4.8, googleReviewCount: 527, priceHint: null, praise: "Deepest review base in Houston at 527 reviews, still holding 4.8. Reviewers repeatedly name technicians for exceeding the estimated time. Wide trade range from ceiling fans to stair rebuilds.", watchOut: "As a larger franchise, expect a slightly higher rate than a solo handyman for the same small job." },
    { name: "Mr. Handyman of NW Houston and Jersey Village", trades: "Carpentry, painting, wallpaper, wood floor repair", area: "NW Houston / Jersey Village", address: "10500 Northwest Fwy #112, Houston, TX 77092", phone: "+1 281-942-6733", googleRating: 4.8, googleReviewCount: 370, priceHint: null, praise: "Reviewers specifically praise detailed paint and wallpaper work, including matching ceiling texture. Clear scheduling with same-visit completion on most standard jobs.", watchOut: "One reviewer described a pricing disagreement over a stair landing quote that ended without the job proceeding. Ask for a clear breakdown of labor pricing upfront." },
    { name: "Handy Andy TV Mounting", trades: "TV mounting, home theater, art mounting, furniture assembly", area: "Houston metro", address: null, phone: "+1 281-626-5853", googleRating: 5.0, googleReviewCount: 237, priceHint: "TV mounting starting at $119 — stated on company site", praise: "Perfect 5.0 across 237 reviews. Reviewers repeatedly name the same technician for cable concealment and precise mounting, including frame TVs and brick / metal-stud installs.", watchOut: "Focused specifically on mounting and AV work rather than general repairs." },
    { name: "New Choice Handy Services", trades: "Furniture assembly, TV mounting, garage storage, general repairs", area: "East Houston", address: "Lenox St, Houston, TX 77011", phone: "+1 281-995-2774", googleRating: 5.0, googleReviewCount: 131, priceHint: null, praise: "Perfect 5.0 across 131 reviews. Reviewers describe same-day response, sometimes within an hour of texting. Accepts Zelle, Venmo, and card.", watchOut: "Solo operator — availability may be tighter during high-demand periods." },
    { name: "Houston Handyman Solution", trades: "Floating shelves, TV & soundbar mounting, artwork, door locks", area: "Houston", address: null, phone: "+1 510-825-9650", googleRating: 4.9, googleReviewCount: 59, priceHint: null, praise: "4.9 across 59 reviews. Reviewers describe the technician, Bilal, arriving the same day or evening the job is called in. Reasonably priced per multiple reviewers.", watchOut: "Smallest review base here — track record is still building." },
    { name: "Kaminskiy Care & Repair — Houston", trades: "General handyman, home maintenance, repairs", area: "Houston", address: null, phone: null, googleRating: 4.7, googleReviewCount: 1150, priceHint: null, praise: "Company Houston page lists 4.7 across 1,150 Google reviews, BBB Accredited, workmanship warranty on every job.", watchOut: "National franchise — confirm the local Houston crew and pricing for your specific job before booking." },
    { name: "Handyman Services of Houston", trades: "Home improvement, plumbing, electrical, pressure washing", area: "NE Houston", address: "4118 Yorkshire St, Houston, TX 77016", phone: "+1 832-800-7210", googleRating: 5.0, googleReviewCount: 2, priceHint: null, praise: "Owner Curtis describes wide-range service across Greater Houston with free estimates. Listed as inexpensive price level in Places.", watchOut: "Only 2 public reviews so far — very early track record. Verify scope and price in writing." }
  ];
  var SEED_JOBS = [
    { title: "Hang 65\" TV + hide cords — living room", category: "TV Mounting", neighborhood: "Cypress", description: "Need a 65-inch TV mounted on drywall with studs, cords hidden in-wall if possible. I have the mount. Living room, single story. SAMPLE listing to show how posting works — post your own real job free.", budgetHint: "Open to bids", urgency: "This week", contactName: "Sample Poster", contactPhone: null },
    { title: "Drywall patch — 2 holes from door handles", category: "Drywall & Paint", neighborhood: "Jersey Village", description: "Two fist-size drywall patches, sand and paint to match. Paint is in the garage. SAMPLE listing — not a real customer job yet.", budgetHint: "Open to bids", urgency: "Flexible", contactName: "Sample Poster", contactPhone: null },
    { title: "Ceiling fan swap + leaky faucet", category: "Electrical & Plumbing", neighborhood: "The Heights", description: "Replace existing ceiling fan (new fan on site) and fix a dripping kitchen faucet. Both in one visit if possible. SAMPLE listing — post your real job to get real private bids.", budgetHint: "Open to bids", urgency: "ASAP", contactName: "Sample Poster", contactPhone: null }
  ];

  var SEED = {
    users: [],
    sessions: [],
    contractors: [],
    jobs: [],
    bids: [],
    payoutSettings: null,
    audienceSessions: [],
    audienceInstalls: {},
    seq: { users: 1, contractors: 1, jobs: 1, bids: 1 }
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var p = JSON.parse(raw); if (p && typeof p === "object") return p; }
    } catch (e) {}
    var fresh = clone(SEED);
    save(fresh);
    return fresh;
  }
  function save(db) { try { localStorage.setItem(LS_KEY, JSON.stringify(db)); } catch (e) {} }
  var DB = load();
  ["users", "sessions", "contractors", "jobs", "bids", "audienceSessions"].forEach(function (t) {
    if (!Array.isArray(DB[t])) DB[t] = [];
  });
  if (!DB.audienceInstalls || typeof DB.audienceInstalls !== "object") DB.audienceInstalls = {};
  if (!("payoutSettings" in DB)) DB.payoutSettings = null;
  if (!DB.seq || typeof DB.seq !== "object") DB.seq = clone(SEED.seq);
  ["users", "contractors", "jobs", "bids"].forEach(function (t) {
    if (typeof DB.seq[t] !== "number" || DB.seq[t] < 1) {
      DB.seq[t] = DB[t].reduce(function (m, r) { return Math.max(m, r.id || 0); }, 0) + 1;
    }
  });

  /* ---- validation helpers (mirror the server's zod schemas) ---- */
  function reqStr(v, name, min, max) {
    if (typeof v !== "string") throw new Error(name + " must be a string.");
    if (v.length < min) throw new Error(name + " is too short.");
    if (max !== null && v.length > max) throw new Error(name + " is too long.");
    return v;
  }
  function reqEmail(v) {
    if (typeof v !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) throw new Error("Invalid email address.");
    return v;
  }
  function reqInt(v, name, min, max) {
    if (typeof v !== "number" || !isFinite(v) || Math.floor(v) !== v) throw new Error(name + " must be a whole number.");
    if (min !== null && v < min) throw new Error(name + " is too small.");
    if (max !== null && v > max) throw new Error(name + " is too large.");
    return v;
  }
  function reqNum(v, name) {
    if (typeof v !== "number" || !isFinite(v)) throw new Error(name + " must be a number.");
    return v;
  }

  /* ---- auth helpers (ported from the server, hash included) ---- */
  function hashPassword(password, salt) {
    var input = salt + ":" + password;
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    var cur = input;
    for (var round = 0; round < 2000; round++) {
      for (var i = 0, ch; i < cur.length; i++) {
        ch = cur.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
      }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      cur = (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16) + salt;
    }
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0") + input.length.toString(16);
  }
  function randomHex(bytes) {
    var out = "";
    var chars = "0123456789abcdef";
    for (var i = 0; i < bytes * 2; i++) out += chars[Math.floor(Math.random() * 16)];
    var t = Date.now().toString(16);
    return (out.slice(0, 16) + t + out.slice(16 + t.length)).slice(0, bytes * 2).padEnd(bytes * 2, "0");
  }
  function newToken() { return randomHex(32) + randomHex(8); }
  function newSalt() { return randomHex(16); }

  function getUserByToken(token) {
    if (!token) return null;
    var s = null;
    DB.sessions.forEach(function (x) { if (x.token === token) s = x; });
    if (!s) return null;
    if (s.expiresAt < Date.now()) return null;
    var u = null;
    DB.users.forEach(function (x) { if (x.id === s.userId) u = x; });
    return u;
  }
  function requireUser(token) {
    var u = getUserByToken(token);
    if (!u) throw new Error("Login required");
    return u;
  }
  function requireAdmin(token) {
    var u = requireUser(token);
    if (u.isAdmin !== 1) throw new Error("Admin access required");
    return u;
  }
  function createSession(userId) {
    var token = newToken();
    DB.sessions.push({ token: token, userId: userId, expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 30, createdAt: Date.now() });
    return token;
  }
  function toUserOut(u) {
    return { id: u.id, email: u.email, displayName: u.displayName, phone: u.phone, isAdmin: u.isAdmin === 1, createdAt: new Date(u.createdAt).toISOString() };
  }
  function rankScore(rating, count, completed) {
    var reviewPart = rating && count ? rating * Math.log10(count + 1) * 4 : 0;
    return Math.round((reviewPart + completed * 12) * 10) / 10;
  }
  function toContractorOut(r) {
    return { id: r.id, name: r.name, trades: r.trades, area: r.area, address: r.address, phone: r.phone, googleRating: r.googleRating, googleReviewCount: r.googleReviewCount, priceHint: r.priceHint, sourceUrl: r.sourceUrl, sourceLabel: r.sourceLabel, praise: r.praise, watchOut: r.watchOut, origin: r.origin, jobsCompletedInApp: r.jobsCompletedInApp, rankScore: rankScore(r.googleRating, r.googleReviewCount, r.jobsCompletedInApp), ownerUserId: r.ownerUserId };
  }
  function findJob(id) { for (var i = 0; i < DB.jobs.length; i++) if (DB.jobs[i].id === id) return DB.jobs[i]; return null; }
  function findContractor(id) { for (var i = 0; i < DB.contractors.length; i++) if (DB.contractors[i].id === id) return DB.contractors[i]; return null; }

  var DEFAULT_PAYOUT_NOTE = "Designated payout destination for the $10/month contractor listing fee: Ty's CashApp, $tyedyeneverdies. CashApp payment is manual and must be confirmed — this app records the designation only, never collects or stores bank account or routing numbers, and does not charge any card automatically.";
  function toPayoutOut(r) {
    if (!r) return { amountCents: 1000, amountLabel: "$10.00/month", recipientName: "Ty", method: "cashapp", destinationLabel: "Ty's CashApp — $tyedyeneverdies", cashappHandle: "$tyedyeneverdies", status: "designated", note: DEFAULT_PAYOUT_NOTE, updatedAt: null };
    return { amountCents: r.amountCents, amountLabel: "$" + (r.amountCents / 100).toFixed(2) + "/month", recipientName: r.recipientName, method: r.method, destinationLabel: r.destinationLabel, cashappHandle: r.cashappHandle, status: r.status, note: DEFAULT_PAYOUT_NOTE, updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : null };
  }

  /* ---- audience tracker helpers (America/Chicago day math) ---- */
  var chicagoDayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" });
  function chicagoDay(date) { return chicagoDayFmt.format(date); }
  function shiftDayKey(key, delta) {
    var d = new Date(key + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  }
  function summarizeAudience(sessions, installs) {
    var visitors = {};
    var total = 0;
    sessions.forEach(function (s) { visitors[s.visitorId] = true; total += s.seconds; });
    var visits = sessions.length;
    return { visitors: Object.keys(visitors).length, visits: visits, installs: installs, totalSeconds: total, avgSessionSeconds: visits > 0 ? Math.round(total / visits) : 0 };
  }
  function audienceStats() {
    var todayKey = chicagoDay(new Date());
    var yesterdayKey = shiftDayKey(todayKey, -1);
    var last7Start = shiftDayKey(todayKey, -6);
    function installsTotal(from, to) {
      var sum = 0;
      Object.keys(DB.audienceInstalls).forEach(function (day) {
        if (from === null || (day >= from && day <= to)) sum += DB.audienceInstalls[day];
      });
      return sum;
    }
    function period(from, to) {
      var rows = from === null ? DB.audienceSessions : DB.audienceSessions.filter(function (s) { return s.day >= from && s.day <= to; });
      return summarizeAudience(rows, installsTotal(from, to));
    }
    return { today: period(todayKey, todayKey), yesterday: period(yesterdayKey, yesterdayKey), last7Days: period(last7Start, todayKey), allTime: period(null, null) };
  }

  var Actions = {
    seedContractors: function () {
      var cCount = 0, jCount = 0;
      if (DB.contractors.length === 0) {
        SEED_CONTRACTORS.forEach(function (c) {
          DB.contractors.push({ id: DB.seq.contractors++, name: c.name, trades: c.trades, area: c.area, address: c.address, phone: c.phone, googleRating: c.googleRating, googleReviewCount: c.googleReviewCount, priceHint: c.priceHint, sourceUrl: SOURCE_URL, sourceLabel: SOURCE_LABEL, praise: c.praise, watchOut: c.watchOut, origin: "public", jobsCompletedInApp: 0, ownerUserId: null, createdAt: Date.now() });
          cCount++;
        });
      }
      if (DB.jobs.length === 0) {
        SEED_JOBS.forEach(function (j) {
          DB.jobs.push({ id: DB.seq.jobs++, title: j.title, category: j.category, neighborhood: j.neighborhood, description: j.description, budgetHint: j.budgetHint, urgency: j.urgency, contactName: j.contactName, contactPhone: j.contactPhone, status: "open", isSample: 1, awardedContractorId: null, ownerUserId: null, neededBy: null, createdAt: Date.now() });
          jCount++;
        });
      }
      return { contractors: cCount, jobs: jCount };
    },

    registerAccount: function (args) {
      reqEmail(args.email);
      reqStr(args.password, "Password", 6, null);
      reqStr(args.displayName, "Display name", 2, null);
      var email = args.email.trim().toLowerCase();
      var exists = DB.users.some(function (u) { return u.email === email; });
      if (exists) throw new Error("An account with that email already exists. Try logging in.");
      var salt = newSalt();
      var user = { id: DB.seq.users++, email: email, displayName: args.displayName.trim(), passwordHash: hashPassword(args.password, salt), passwordSalt: salt, phone: (args.phone === undefined ? null : args.phone), isAdmin: 0, createdAt: Date.now() };
      DB.users.push(user);
      var token = createSession(user.id);
      return { token: token, user: toUserOut(user) };
    },

    login: function (args) {
      reqEmail(args.email);
      reqStr(args.password, "Password", 1, null);
      var email = args.email.trim().toLowerCase();
      var user = null;
      DB.users.forEach(function (u) { if (u.email === email) user = u; });
      if (!user || hashPassword(args.password, user.passwordSalt) !== user.passwordHash) throw new Error("Wrong email or password.");
      var token = createSession(user.id);
      return { token: token, user: toUserOut(user) };
    },

    logout: function (args) {
      reqStr(args.token, "Token", 0, null);
      DB.sessions = DB.sessions.filter(function (s) { return s.token !== args.token; });
      return { ok: true };
    },

    getMe: function (args) {
      var u = getUserByToken(args.token || null);
      return { user: u ? toUserOut(u) : null };
    },

    listContractors: function () {
      var mapped = DB.contractors.map(toContractorOut);
      mapped.sort(function (a, b) { return b.rankScore - a.rankScore; });
      return { contractors: mapped };
    },

    listJobs: function (args) {
      var viewer = getUserByToken(args.token || null);
      var counts = {};
      DB.bids.forEach(function (b) { counts[b.jobId] = (counts[b.jobId] || 0) + 1; });
      var myBidJobIds = {};
      if (viewer) DB.bids.forEach(function (b) { if (b.bidderUserId === viewer.id) myBidJobIds[b.jobId] = true; });
      var rows = DB.jobs.slice().sort(function (a, b) { return b.id - a.id; });
      var jobs = rows.map(function (r) {
        var isOwner = viewer ? r.ownerUserId === viewer.id : false;
        var isAdminViewer = viewer ? viewer.isAdmin === 1 : false;
        return {
          id: r.id, title: r.title, category: r.category, neighborhood: r.neighborhood, description: r.description, budgetHint: r.budgetHint, urgency: r.urgency,
          contactName: r.contactName, contactPhone: (isOwner || isAdminViewer) ? r.contactPhone : null,
          status: r.status, isSample: r.isSample === 1, awardedContractorId: r.awardedContractorId, ownerUserId: r.ownerUserId,
          neededBy: r.neededBy, createdAt: new Date(r.createdAt).toISOString(), bidCount: counts[r.id] || 0,
          viewerIsOwner: isOwner, viewerIsAdmin: isAdminViewer, viewerHasBid: !!myBidJobIds[r.id]
        };
      });
      if (args.category && args.category !== "All") jobs = jobs.filter(function (j) { return j.category === args.category; });
      if (args.neighborhood && args.neighborhood !== "All Houston") jobs = jobs.filter(function (j) { return j.neighborhood === args.neighborhood; });
      return { jobs: jobs };
    },

    postJob: function (args) {
      var user = requireUser(args.token);
      reqStr(args.title, "Title", 3, null);
      reqStr(args.category, "Category", 1, null);
      reqStr(args.neighborhood, "Neighborhood", 1, null);
      reqStr(args.description, "Description", 10, null);
      var row = {
        id: DB.seq.jobs++,
        title: args.title, category: args.category, neighborhood: args.neighborhood, description: args.description,
        budgetHint: (args.budgetHint === undefined ? null : args.budgetHint),
        urgency: (args.urgency === undefined ? "Flexible" : args.urgency),
        contactName: (args.contactName && args.contactName.trim()) || user.displayName,
        contactPhone: (args.contactPhone === undefined ? (user.phone || null) : args.contactPhone),
        neededBy: (args.neededBy === undefined ? null : args.neededBy),
        isSample: 0, status: "open", awardedContractorId: null, ownerUserId: user.id, createdAt: Date.now()
      };
      DB.jobs.push(row);
      return { id: row.id };
    },

    submitBid: function (args) {
      var user = requireUser(args.token);
      reqInt(args.jobId, "Job id", null, null);
      reqStr(args.contractorName, "Contractor name", 1, null);
      var amount = reqNum(args.amount, "Amount");
      if (Math.floor(amount) !== amount || amount <= 0) throw new Error("Amount must be a positive whole number.");
      reqStr(args.message, "Message", 3, null);
      reqStr(args.contactPhone, "Contact phone", 7, null);
      var job = findJob(args.jobId);
      if (!job) throw new Error("Job not found");
      if (job.ownerUserId === user.id) throw new Error("You can't bid on your own job.");
      var row = { id: DB.seq.bids++, jobId: args.jobId, contractorId: (args.contractorId === undefined ? null : args.contractorId), contractorName: args.contractorName, amount: args.amount, message: args.message, contactPhone: args.contactPhone, timeframe: (args.timeframe === undefined ? null : args.timeframe), bidderUserId: user.id, createdAt: Date.now() };
      DB.bids.push(row);
      return { id: row.id };
    },

    listBidsForJob: function (args) {
      reqInt(args.jobId, "Job id", null, null);
      var viewer = getUserByToken(args.token || null);
      var job = findJob(args.jobId);
      if (!job) return { bids: [], access: "none", message: "Job not found." };
      var all = DB.bids.filter(function (b) { return b.jobId === args.jobId; }).sort(function (a, b) { return a.amount - b.amount; });
      var mapped = all.map(function (r) {
        return { id: r.id, jobId: r.jobId, contractorId: r.contractorId, contractorName: r.contractorName, amount: r.amount, message: r.message, contactPhone: r.contactPhone, timeframe: r.timeframe, bidderUserId: r.bidderUserId, createdAt: new Date(r.createdAt).toISOString() };
      });
      if (!viewer) return { bids: [], access: "none", message: "Log in to see bids. Only the job poster and admin can see all bids on a job." };
      if (viewer.isAdmin === 1) return { bids: mapped, access: "admin", message: "Admin view — all bids visible for moderation." };
      if (job.ownerUserId === viewer.id) return { bids: mapped, access: "owner", message: "You're the poster — only you (and admin for moderation) can see all bids." };
      if (job.isSample === 1 && !job.ownerUserId) return { bids: [], access: "none", message: "Sample job — bids are shown only to its poster once real accounts own jobs. Log in and post your own job to see real private bids." };
      var own = mapped.filter(function (b) { return b.bidderUserId === viewer.id; });
      if (own.length > 0) return { bids: own, access: "own_only", message: "You can see only your own bid here. Other contractors' bids stay private." };
      return { bids: [], access: "none", message: "Bids are private. Only the job poster and admin can see all bids on this job." };
    },

    registerContractor: function (args) {
      var user = requireUser(args.token);
      reqStr(args.name, "Name", 2, null);
      reqStr(args.trades, "Trades", 2, null);
      reqStr(args.area, "Area", 2, null);
      reqStr(args.phone, "Phone", 7, null);
      var row = { id: DB.seq.contractors++, name: args.name, trades: args.trades, area: args.area, address: null, phone: args.phone, googleRating: null, googleReviewCount: null, priceHint: null, sourceUrl: null, sourceLabel: "In-app signup — no public reviews yet", praise: null, watchOut: null, origin: "inapp", jobsCompletedInApp: 0, ownerUserId: user.id, createdAt: Date.now() };
      DB.contractors.push(row);
      return { id: row.id };
    },

    completeJob: function (args) {
      var user = requireUser(args.token);
      reqInt(args.jobId, "Job id", null, null);
      reqInt(args.contractorId, "Contractor id", null, null);
      var job = findJob(args.jobId);
      if (!job) throw new Error("Job not found");
      if (job.ownerUserId !== user.id && user.isAdmin !== 1) throw new Error("Only the poster or admin can mark this job completed.");
      job.status = "completed";
      job.awardedContractorId = args.contractorId;
      var c = findContractor(args.contractorId);
      if (c) c.jobsCompletedInApp += 1;
      return { ok: true };
    },

    getPayoutSettings: function () { return toPayoutOut(DB.payoutSettings); },

    adminUpdatePayoutSettings: function (args) {
      var admin = requireAdmin(args.token);
      if (["wells_fargo", "cashapp"].indexOf(args.method) < 0) throw new Error("Invalid payout method.");
      reqStr(args.destinationLabel, "Destination label", 3, 80);
      if (args.cashappHandle !== undefined) reqStr(args.cashappHandle, "CashApp handle", 0, 40);
      var status = args.status === undefined ? "designated" : args.status;
      if (["designated", "connected"].indexOf(status) < 0) throw new Error("Invalid payout status.");
      var handle = args.method === "cashapp" ? ((args.cashappHandle && args.cashappHandle.trim()) || null) : null;
      if (DB.payoutSettings) {
        DB.payoutSettings.method = args.method;
        DB.payoutSettings.destinationLabel = args.destinationLabel.trim();
        DB.payoutSettings.cashappHandle = handle;
        DB.payoutSettings.status = status;
        DB.payoutSettings.amountCents = 1000;
        DB.payoutSettings.recipientName = "Ty";
        DB.payoutSettings.updatedByUserId = admin.id;
        DB.payoutSettings.updatedAt = Date.now();
      } else {
        DB.payoutSettings = { id: 1, amountCents: 1000, recipientName: "Ty", method: args.method, destinationLabel: args.destinationLabel.trim(), cashappHandle: handle, status: status, updatedByUserId: admin.id, updatedAt: Date.now() };
      }
      return toPayoutOut(DB.payoutSettings);
    },

    adminListUsers: function (args) {
      requireAdmin(args.token);
      var rows = DB.users.slice().sort(function (a, b) { return b.id - a.id; });
      return { users: rows.map(toUserOut) };
    },

    adminDeleteJob: function (args) {
      requireAdmin(args.token);
      reqInt(args.jobId, "Job id", null, null);
      DB.bids = DB.bids.filter(function (b) { return b.jobId !== args.jobId; });
      DB.jobs = DB.jobs.filter(function (j) { return j.id !== args.jobId; });
      return { ok: true };
    },

    adminDeleteBid: function (args) {
      requireAdmin(args.token);
      reqInt(args.bidId, "Bid id", null, null);
      DB.bids = DB.bids.filter(function (b) { return b.id !== args.bidId; });
      return { ok: true };
    },

    adminDeleteContractor: function (args) {
      requireAdmin(args.token);
      reqInt(args.contractorId, "Contractor id", null, null);
      DB.contractors = DB.contractors.filter(function (c) { return c.id !== args.contractorId; });
      return { ok: true };
    },

    adminSetJobStatus: function (args) {
      requireAdmin(args.token);
      reqInt(args.jobId, "Job id", null, null);
      if (["open", "awarded", "completed"].indexOf(args.status) < 0) throw new Error("Invalid job status.");
      var job = findJob(args.jobId);
      if (job) job.status = args.status;
      return { ok: true };
    },

    adminDeleteUser: function (args) {
      var admin = requireAdmin(args.token);
      reqInt(args.userId, "User id", null, null);
      if (admin.id === args.userId) throw new Error("You can't delete your own admin account.");
      DB.sessions = DB.sessions.filter(function (s) { return s.userId !== args.userId; });
      DB.users = DB.users.filter(function (u) { return u.id !== args.userId; });
      return { ok: true };
    },

    adminToggleAdmin: function (args) {
      var admin = requireAdmin(args.token);
      reqInt(args.userId, "User id", null, null);
      if (typeof args.isAdmin !== "boolean") throw new Error("isAdmin must be true or false.");
      if (admin.id === args.userId && !args.isAdmin) throw new Error("You can't remove your own admin access.");
      DB.users.forEach(function (u) { if (u.id === args.userId) u.isAdmin = args.isAdmin ? 1 : 0; });
      return { ok: true };
    },

    startAudienceSession: function (args) {
      var visitorId = reqStr(args.visitorId, "Visitor id", 1, 128);
      var sessionId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "s-" + Date.now() + "-" + Math.random().toString(36).slice(2);
      DB.audienceSessions.push({ sessionId: sessionId, visitorId: visitorId, day: chicagoDay(new Date()), seconds: 0 });
      return { sessionId: sessionId };
    },

    audienceHeartbeat: function (args) {
      var sessionId = reqStr(args.sessionId, "Session id", 1, 128);
      var seconds = reqInt(args.seconds, "Seconds", 0, 86400 * 7);
      DB.audienceSessions.forEach(function (s) {
        if (s.sessionId === sessionId) s.seconds = Math.max(s.seconds, seconds);
      });
      return { ok: true };
    },

    recordInstall: function () {
      var day = chicagoDay(new Date());
      DB.audienceInstalls[day] = (DB.audienceInstalls[day] || 0) + 1;
      return { ok: true };
    },

    getAudienceStats: function () { return audienceStats(); },

    getAudienceDaily: function () {
      var todayKey = chicagoDay(new Date());
      var days = [];
      for (var back = 29; back >= 0; back--) {
        var day = shiftDayKey(todayKey, -back);
        var daySessions = DB.audienceSessions.filter(function (s) { return s.day === day; });
        var visitors = {};
        var total = 0;
        daySessions.forEach(function (s) { visitors[s.visitorId] = true; total += s.seconds; });
        days.push({ day: day, visitors: Object.keys(visitors).length, visits: daySessions.length, installs: DB.audienceInstalls[day] || 0, totalSeconds: total });
      }
      return { days: days };
    },

    resetAudienceStats: function () {
      DB.audienceSessions = [];
      DB.audienceInstalls = {};
      return { ok: true };
    }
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
