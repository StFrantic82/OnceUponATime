// Once Upon a Time — online rooms. Every browser runs the same engine: the player whose step it is plays it, then publishes the
// whole table (play.js). The host also plays the bots. Transport: the Firebase Realtime Database of the Minikin City project
// (rooms/OUAT3-xxxxx, same shape as the older versions: meta, members, state, moves), or, with ?local in the address, the
// browser's own storage (several tabs, for testing).
(function () {
  const FIREBASE = { apiKey: "AIzaSyBOxIm5M9ZCkU3ga4Lz-ngIstK58XorSXw", authDomain: "minikin-city.firebaseapp.com", databaseURL: "https://minikin-city-default-rtdb.europe-west1.firebasedatabase.app", projectId: "minikin-city", storageBucket: "minikin-city.firebasestorage.app", messagingSenderId: "174577196758", appId: "1:174577196758:web:4acdbe134c70a03b2db377" };
  const PREFIX = "OUAT3-", FB = "10.12.2", LOCAL = /[?&]local\b/.test(location.search), KEY = "ouat3:";
  const loadScript = (src) => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ko(new Error(`cannot load ${src}`)); document.head.appendChild(s); });
  const Fire = {
    async init() {
      if (this.db) return;
      for (const m of ["app", "auth", "database"]) await loadScript(`https://www.gstatic.com/firebasejs/${FB}/firebase-${m}-compat.js`);
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE);
      await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION);
      await firebase.auth().signInAnonymously();
      this.db = firebase.database();
    },
    set(p, v) { return this.db.ref(p).set(v); },
    async get(p) { return (await this.db.ref(p).get()).val(); },
    on(p, cb) { const ref = this.db.ref(p), h = (s) => cb(s.val()); ref.on("value", h); return () => ref.off("value", h); },
  };
  const Tab = {
    subs: [],
    async init() { if (!this.on1) { this.on1 = true; addEventListener("storage", (e) => { if (e.key && e.key.startsWith(KEY)) this.fire(e.key.slice(KEY.length)); }); } },
    read(p) {
      const v = localStorage.getItem(KEY + p); if (v !== null) return JSON.parse(v);
      const out = {}, pre = `${KEY + p}/`; let any = false;
      for (let i = 0; i < localStorage.length; i += 1) { const k = localStorage.key(i); if (k.startsWith(pre) && !k.slice(pre.length).includes("/")) { out[k.slice(pre.length)] = JSON.parse(localStorage.getItem(k)); any = true; } }
      return any ? out : null;
    },
    fire(p) { for (const s of this.subs) if (p === s.p || p.startsWith(`${s.p}/`)) s.cb(this.read(s.p)); },
    async set(p, v) {
      if (v === null) { for (let i = localStorage.length - 1; i >= 0; i -= 1) { const k = localStorage.key(i); if (k === KEY + p || k.startsWith(`${KEY + p}/`)) localStorage.removeItem(k); } } else localStorage.setItem(KEY + p, JSON.stringify(v));
      this.fire(p);
    },
    async get(p) { return this.read(p); },
    on(p, cb) { const s = { p, cb }; this.subs.push(s); setTimeout(() => cb(this.read(p)), 0); return () => { this.subs = this.subs.filter((q) => q !== s); }; },
  };
  const DB = LOCAL ? Tab : Fire;
  // One player id per tab, kept when that tab is reloaded.
  const mem = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { /* not kept */ } } };
  let pid = mem.get("ouat3-pid"); if (!pid) { pid = `p${Math.random().toString(36).slice(2, 12)}`; mem.set("ouat3-pid", pid); }
  const letter = () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)];
  // The code tells the version of the game: it starts with S for the simple version, and never with S for the normal one.
  const isSimple = () => document.body.dataset.version === "simple";
  const newCode = () => { let a = "S"; while (!isSimple() && a === "S") a = letter(); return a + letter() + letter() + letter() + letter(); };
  const clean = (c) => String(c || "").toUpperCase().replace(/^OUAT3?-/, "").replace(/[^A-Z0-9]/g, "").slice(0, 5);

  window.OUATNET = function (on) {
    let code = "", meta = null, members = {}, subs = [], playing = false, gone = false;
    const at = (sub) => `rooms/${PREFIX + code}/${sub}`;
    const stop = () => { gone = true; subs.forEach((u) => u()); subs = []; };
    const fail = (k, e) => { if (e) console.warn("online:", e.message || e); if (gone) return; stop(); mem.set("ouat3-room", null); on.error(k); };
    const link = () => `${location.origin === "null" || location.protocol === "file:" ? location.href.split(/[?#]/)[0] : location.origin + location.pathname}?room=${code}${LOCAL ? "&local" : ""}`;
    const list = () => Object.entries(members).sort((a, b) => a[1].joined - b[1].joined).slice(0, 4);
    const api = {
      host: false,
      async open() { try { await DB.init(); return true; } catch (e) { fail("errNet", e); return false; } },
      async create(name, n) {
        if (!(await api.open())) return;
        code = newCode(); api.host = true;
        try { await DB.set(at("meta"), { host: pid, created: Date.now(), settings: { players: n }, started: false }); await DB.set(at(`members/${pid}`), { name, joined: Date.now() }); } catch (e) { fail("errNet", e); return; }
        enter();
      },
      async join(c, name) {
        code = clean(c); if (code.length < 5) { fail("errNoRoom"); return; }
        if ((code[0] === "S") !== isSimple()) { mem.set("ouat-go", JSON.stringify({ online: { code, name } })); location.href = `${isSimple() ? "play" : "puzzle"}.html${LOCAL ? "?local" : ""}`; return; }
        if (!(await api.open())) return;
        try {
          const m = await DB.get(at("meta")); if (!m) { fail("errNoRoom"); return; }
          const all = (await DB.get(at("members"))) || {}; api.host = m.host === pid;
          if (!all[pid]) {
            if (m.started) { fail("errStarted"); return; }
            if (Object.keys(all).length >= 4) { fail("errFull"); return; }
            await DB.set(at(`members/${pid}`), { name, joined: Date.now() });
          }
        } catch (e) { fail("errNet", e); return; }
        enter();
      },
      async launch() { // host only
        if (!api.host || playing) return; playing = true;
        const people = list(), n = Math.min(4, Math.max(people.length, meta.settings.players)), bots = ["Léa", "Hugo", "Nina"];
        const seats = people.map(([id, m]) => ({ name: m.name, uid: id, kind: "human" }));
        while (seats.length < n) seats.push({ name: bots[seats.length - people.length], kind: "bot" });
        meta = { ...meta, started: true, seats };
        const raw = on.deal(seats, seats.findIndex((s) => s.uid === pid));
        try { await DB.set(at("state"), raw); await DB.set(at("meta"), meta); } catch (e) { fail("errNet", e); return; }
        follow();
      },
      publish(raw) { DB.set(at("state"), raw).catch((e) => console.warn("online:", e.message)); },
      live(raw) { DB.set(at("moves/live"), raw).catch(() => {}); },
      setSeats(seats) { meta = { ...meta, seats }; DB.set(at("meta"), meta).catch((e) => console.warn("online:", e.message)); },
      leave() { const c = code; mem.set("ouat3-room", null); if (c && !playing) DB.set(api.host ? `rooms/${PREFIX + c}` : at(`members/${pid}`), null).catch(() => {}); stop(); },
    };
    const mySeat = () => (meta.seats || []).findIndex((s) => s.uid === pid);
    function tell() { if (!playing && meta) on.lobby({ code, link: link(), host: api.host, n: meta.settings.players, members: list().map(([id, m]) => ({ name: m.name, me: id === pid, host: id === meta.host })) }); }
    function follow() {
      playing = true;
      subs.push(DB.on(at("state"), (raw) => { if (raw && !gone) on.state(raw); }), DB.on(at("moves/live"), (raw) => { if (raw && !gone) on.live(raw); }));
    }
    function enter() {
      mem.set("ouat3-room", code); try { history.replaceState(null, "", link()); } catch (e) { /* the address stays as it is */ }
      subs.push(DB.on(at("meta"), (m) => {
        if (gone) return;
        if (!m) { fail("errClosed"); return; }
        meta = m;
        if (m.started) { on.seats(m.seats, mySeat()); if (!playing) follow(); } else tell();
      }), DB.on(at("members"), (m) => { members = m || {}; if (!gone) tell(); }));
    }
    return api;
  };
  // Texts of the online play, for both versions of the game
  OUATNET.TXT = {
    en: { tuto: "Tutorial", connecting: "Connecting…", roomT: "Your room", roomShare: "Send this code or this link to your friends.", roomLink: "Link", copy: "Copy the link", copied: "Copied", hostTag: "host", freeSeat: "Bot, or a friend who joins", waitHost: "The host will start the game.", leave: "Leave", online: "Play online", name: "Your name", code: "Room code", join: "Join", openSite: "Play online on the website", bot: "bot", away: "Let a bot play for {n}", backin: "Give {n} the seat back", sureNet: "Leave this online game?", errNet: "Online play is not available here.", errNoRoom: "This room does not exist. Check the code.", errStarted: "This game has already started.", errFull: "This room is full (4 players).", errClosed: "The room was closed." },
    fr: { tuto: "Tutoriel", connecting: "Connexion…", roomT: "Votre salle", roomShare: "Envoyez ce code ou ce lien à vos amis.", roomLink: "Lien", copy: "Copier le lien", copied: "Copié", hostTag: "hôte", freeSeat: "Bot, ou un ami qui rejoint", waitHost: "L’hôte va lancer la partie.", leave: "Quitter", online: "Jouer en ligne", name: "Votre nom", code: "Code de la salle", join: "Rejoindre", openSite: "Jouer en ligne sur le site", bot: "bot", away: "Laisser un bot jouer pour {n}", backin: "Rendre sa place à {n}", sureNet: "Quitter cette partie en ligne ?", errNet: "Le jeu en ligne n’est pas disponible ici.", errNoRoom: "Cette salle n’existe pas. Vérifiez le code.", errStarted: "Cette partie a déjà commencé.", errFull: "Cette salle est pleine (4 joueurs).", errClosed: "La salle a été fermée." },
    it: { tuto: "Tutorial", connecting: "Connessione…", roomT: "La tua stanza", roomShare: "Invia questo codice o questo link ai tuoi amici.", roomLink: "Link", copy: "Copia il link", copied: "Copiato", hostTag: "host", freeSeat: "Bot, o un amico che si unisce", waitHost: "L’host avvierà la partita.", leave: "Esci", online: "Gioca online", name: "Il tuo nome", code: "Codice della stanza", join: "Entra", openSite: "Gioca online sul sito", bot: "bot", away: "Lascia giocare un bot per {n}", backin: "Restituisci il posto a {n}", sureNet: "Lasciare questa partita online?", errNet: "Il gioco online non è disponibile qui.", errNoRoom: "Questa stanza non esiste. Controlla il codice.", errStarted: "Questa partita è già iniziata.", errFull: "Questa stanza è piena (4 giocatori).", errClosed: "La stanza è stata chiusa." },
  };
  // After a reload of the tab, the player goes straight back to the room.
  OUATNET.rejoin = (room) => (room && mem.get("ouat3-room") === clean(room) ? { code: room, name: "" } : null);
})();
