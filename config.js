/* Project Replay: default site content.
   The live site uses whatever you save in admin.html; this file is the
   starting point and the fallback if the saved version can't load. */
window.DEFAULT_CONFIG = {
  featured: "kingpin",
  site: {
    tagline: "PRESS ▶ PLAY. THEN PLAY IT AGAIN.",
    lead: "Strategy, sports management, crime sims and party games. Free in your browser, nothing to download, and no two runs play out the same.",
    ctaPrimary: "Browse games",
    ctaSecondary: "Join the community",
    libraryTitle: "The library",
    librarySub: "Pick something and hit play. Your progress saves in your browser.",
    aboutTitle: "Built to be replayed",
    aboutSub: "The best games are the ones you start over the second you finish.",
    pillars: [
      { title: "Never the same twice", text: "Randomized rivals, events and outcomes mean every playthrough tells a new story." },
      { title: "Open a tab and play", text: "Everything runs in your browser on desktop or phone. No installs, no accounts required." },
      { title: "Shaped by players", text: "New features and fixes come straight from player feedback." }
    ],
    communityTitle: "Play with the crew",
    communityText: "Share your best runs, report bugs, vote on what gets built next and catch game nights with other players.",
    discordLabel: "Join the Discord",
    discord: "",
    tiktok: "",
    instagram: "",
    twitch: "",
    socialHandle: "",
    footerText: "Games worth another run."
  },
  games: [
    { slug:"kingpin", title:"Kingpin", genre:"Crime", status:"live",
      desc:"A cyberpunk mafia RPG. Build your crew, run your turf and climb from street hustler to the top of the underworld.",
      tags:["RPG","Crime","Multiplayer"], colors:["#4b0a2e","#c2185b"], accent:"#c2185b", glyph:"crown", url:"/games/kingpin/", logo:"", hidden:false },
    { slug:"family-business", title:"Family Business", genre:"Crime", status:"beta",
      desc:"Pick a city and build a crime family. Promote captains, bribe detectives, outlast rivals and survive succession.",
      tags:["Simulation","Crime"], colors:["#3a0d0d","#a3361f"], accent:"#a3361f", glyph:"building", url:"/games/family-business/", logo:"", hidden:false },
    { slug:"the-agency", title:"The Agency", genre:"Sports", status:"beta",
      desc:"Sports agent meets life sim. Recruit prospects, negotiate contracts across four pro leagues and build your rep.",
      tags:["Sports","Life Sim"], colors:["#0b2e24","#1f8a66"], accent:"#1f8a66", glyph:"briefcase", url:"/games/the-agency/", logo:"", hidden:false },
    { slug:"front-office", title:"Front Office", genre:"Sports", status:"live",
      desc:"Take over one of 32 pro football teams. Draft, sign, cut, then sim the season and see whether you keep your job.",
      tags:["Sports","Management"], colors:["#0c1c44","#2a62c9"], accent:"#2a62c9", glyph:"clipboard", url:"/games/front-office/", logo:"", hidden:false },
    { slug:"president", title:"Commander in Chief", genre:"Strategy", status:"live",
      desc:"Win a 16-week campaign, debate your rivals, then govern month by month and try to survive re-election.",
      tags:["Politics","Simulation"], colors:["#101a45","#b3202a"], accent:"#b3202a", glyph:"star", url:"/games/president/", logo:"", hidden:false },
    { slug:"seven-crowns", title:"Seven Crowns", genre:"Strategy", status:"live",
      desc:"Rule a kingdom among scheming dynasties. Forge alliances, raise generals, conquer neighbors and secure your line.",
      tags:["Strategy","Medieval"], colors:["#2e1a08","#b07a22"], accent:"#b07a22", glyph:"castle", url:"/games/seven-crowns/", logo:"", hidden:false },
    { slug:"claim-the-crown", title:"Claim the Crown", genre:"Strategy", status:"beta",
      desc:"The monarch is dead. Rally the duchies, outmaneuver rival claimants and take the throne in a succession crisis.",
      tags:["Strategy","Medieval"], colors:["#24103a","#7a3fb8"], accent:"#7a3fb8", glyph:"crown", url:"/games/claim-the-crown/", logo:"", hidden:false },
    { slug:"two-of-us", title:"Two of Us", genre:"Casual & Party", status:"live",
      desc:"A game for couples. Daily check-ins plus quick, playful games to keep things fun between the two of you.",
      tags:["Couples","Casual"], colors:["#3d0b1c","#d0436a"], accent:"#d0436a", glyph:"heart", url:"/games/two-of-us/", logo:"", hidden:false },
    { slug:"tycoon", title:"Untitled Tycoon", genre:"Strategy", status:"soon",
      desc:"Start small, open locations, crush competitors and build a business empire. Currently in the workshop.",
      tags:["Tycoon","Business"], colors:["#16171b","#4a4e57"], accent:"#4a4e57", glyph:"chart", url:"/games/tycoon/", logo:"", hidden:false }
  ]
};

/* Shared helpers used by index.html and admin.html */
window.REPLAY = {
  API: "/.netlify/functions/config",
  DRAFT_KEY: "replay_preview_config",
  GLYPHS: {
    crown:'<path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z"/><path d="M4 21h16"/>',
    building:'<rect x="4" y="3" width="10" height="18"/><path d="M14 9h6v12h-6M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1"/>',
    briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8 10l2 2 4-4M8 16h8"/>',
    star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    castle:'<path d="M3 21V9h3V6h3v3h6V6h3v3h3v12z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>',
    heart:'<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
    grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
    chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    sword:'<path d="M14.5 3H21v6.5L9 21.5 2.5 15z"/><path d="m6 12 6 6M4 20l2-2"/>',
    ball:'<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    dice:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2"/><circle cx="16" cy="16" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="16" cy="8" r="1.2"/><circle cx="8" cy="16" r="1.2"/>',
    rocket:'<path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2z"/><path d="M9 15l-3 4h4M15 15l3 4h-4M12 9v.01"/>'
  },
  esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); },
  color(c, fb){ return /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : fb; },
  safeUrl(u){ u = String(u || "").trim(); return /^(https?:\/\/|\/)/i.test(u) ? u : "#"; },
  mono(t){ const w = String(t||"?").replace(/^(the|a)\s+/i,"").split(/\s+/).filter(Boolean); return (w.length>1 ? w[0][0]+w[1][0] : (w[0]||"?").slice(0,2)).toUpperCase(); },
  href(g){ return this.safeUrl(g.url); },
  safeImg(u){ return /^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+\/=]+$/i.test(u || "") ? u : ""; },
  /* a game shows on the site only once it has a logo and a link */
  needs(g){ const n = []; if (!this.safeImg(g.logo)) n.push("logo"); if (this.safeUrl(g.url) === "#") n.push("link"); return n; },
  ready(g){ return !g.hidden && this.needs(g).length === 0; },
  accent(g){ return this.color(g.accent, this.color(g.colors && g.colors[1], "#e3121b")); },
  cover(g){
    const c1 = this.color(g.colors && g.colors[0], "#16171b"), c2 = this.color(g.colors && g.colors[1], "#4a4e57");
    const img = this.safeImg(g.logo);
    const inner = img
      ? `<img class="logo-img" src="${img}" alt="${this.esc(g.title)} logo">`
      : `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${this.GLYPHS[g.glyph] || this.GLYPHS.star}</svg><span class="mono">${this.esc(this.mono(g.title))}</span>`;
    return `<div class="cover${img ? " has-logo" : ""}" style="--c1:${c1};--c2:${c2};--accent:${this.accent(g)}">${inner}</div>`;
  },
  merge(base, saved){
    // keep any new default fields the saved copy doesn't have yet
    if (!saved || typeof saved !== "object") return structuredClone(base);
    const out = structuredClone(base);
    out.featured = saved.featured ?? out.featured;
    out.site = Object.assign(out.site, saved.site || {});
    if (Array.isArray(saved.games)) out.games = saved.games;
    return out;
  },
  async load(){
    try {
      const r = await fetch(this.API, { cache: "no-store" });
      if (r.ok) { const j = await r.json(); if (j && j.games) return { cfg: this.merge(DEFAULT_CONFIG, j), source: "server" }; }
    } catch (e) {}
    try {
      const d = JSON.parse(localStorage.getItem(this.DRAFT_KEY) || "null");
      if (d && d.games) return { cfg: this.merge(DEFAULT_CONFIG, d), source: "draft" };
    } catch (e) {}
    return { cfg: structuredClone(DEFAULT_CONFIG), source: "default" };
  }
};
