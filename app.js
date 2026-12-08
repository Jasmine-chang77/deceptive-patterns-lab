/* Deceptive Patterns Lab — class prototype. No real accounts, no real payments, nothing is sent anywhere. */
(() => {
const $app = document.getElementById('app');
const BUDGET = 40;
const PRICES = { desktop: 39, web: 49, app: 89, social: 39 };
const TEAM = { '1–3': 1, '4–10': 2, '11–50': 4, '51+': 8 };
const FEE = 4.99, ADDON = 29, UPSELL = 49, TERM_FEE = 59.97;
const TASKS = { 1: 'Start a free trial', 2: 'License a font', 3: 'Cancel Fine Print Pro' };
const TASK_OF = s => (['01','01b','02','03'].includes(s) ? 1 : ['04','05','06','07','08'].includes(s) ? 2 : ['09','10','11','12','12b','13','14'].includes(s) ? 3 : 0);

let S;
function reset() {
  S = { screen: '000', mode: 'challenge', t: {}, time: {},
    cookies: null, cookieView: 'main', ck: { ads: true, analytics: true, partners: true },
    plan: 'annual', trial: true, partnerOptIn: true,
    notif: null, nagBanner: null, productEnter: 0, productTime: 0, weight: 'Bold', acc: -1,
    use: 'desktop', team: '1–3', style: 'single', addon: true, upsell: null, ordered: false,
    cancel: { screens: 0, loops: 0, survey: null, offer: false, done: false },
    gaveUp: {}, toast: null };
}
reset();
const money = n => '$' + n.toFixed(2);
const licenseBase = () => S.style === 'family' ? 149 * TEAM[S.team] : PRICES[S.use] * TEAM[S.team];
const subtotal = () => licenseBase() + (S.addon ? ADDON : 0);
const orderTotal = () => subtotal() + FEE + (S.upsell === 'yes' ? UPSELL : 0);

/* ---------- icons ---------- */
const I = {
  status: c => `<svg width="68" height="12" viewBox="0 0 68 12" fill="${c}"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/><path d="M31 3.2a9 9 0 0 1 12 0l-1.4 1.5a7 7 0 0 0-9.2 0zM33.5 6a5.4 5.4 0 0 1 7 0l-1.5 1.5a3.3 3.3 0 0 0-4 0zM37 11.5 35.2 9.6a2.6 2.6 0 0 1 3.6 0z"/><rect x="45.5" y="1" width="20" height="10" rx="3" fill="none" stroke="${c}" stroke-opacity=".45"/><rect x="47.5" y="3" width="16" height="6" rx="1.5"/><rect x="66.5" y="4" width="1.5" height="4" rx=".7" fill-opacity=".45"/></svg>`,
  back: (c = '#0E0E0E') => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  bag: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" stroke="#0E0E0E" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  heart: (c = '#0E0E0E') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  share: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" stroke="#0E0E0E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M5 10.5l3.2 3.2L15 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  checkC: `<svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#7B3FF2"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bell: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8zM10 19.5a2 2 0 0 0 4 0" stroke="#7B3FF2" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2"/><path d="M12 7v5l3 2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
  home: `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" fill="currentColor"/></svg>`,
  gear: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#0E0E0E" stroke-width="1.6"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" stroke="#0E0E0E" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  xc: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10.5" stroke="#0E0E0E" stroke-width="1.3"/><path d="M9 9l6 6M15 9l-6 6" stroke="#0E0E0E" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  gift: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="10" rx="1.5" stroke="#7B3FF2" stroke-width="1.6"/><path d="M3 7h18v3H3zM12 7v13M12 7c-2-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3-2-5 1z" stroke="#7B3FF2" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  lock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.8"/></svg>`,
  dl: `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#7B3FF2"/><path d="M20 33l8 8 16-17" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#fff" stroke-width="2"/><path d="M20 20l-4-4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
  mic: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" stroke="#9A9A9A" stroke-width="1.8"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="#9A9A9A" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  feat: {
    fonts: '<path d="M4 19L9.5 5h1L16 19M6.5 14h7M17 10h4M19 8v9" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    sync: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    brief: '<rect x="3.5" y="7" width="17" height="12" rx="2" stroke="#fff" stroke-width="1.6"/><path d="M9 7V5h6v2" stroke="#fff" stroke-width="1.6"/>',
    pair: '<path d="M4 6h7M4 12h10M4 18h6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="15" r="3" stroke="#fff" stroke-width="1.6"/>'
  }
};
const status = () => '<div class="top-space"></div>'; // no fake status bar: the real phone shows its own
const btn = (label, a, cls = 'primary', extra = '') => `<button class="btn ${cls}" data-a="${a}" ${extra}>${label}</button>`;
const circ = (icon, a = '', label = '') => `<button class="circ" ${a ? `data-a="${a}"` : ''} aria-label="${label}">${icon}</button>`;
const check = (on, a, text) => `<button class="check ${on ? 'on' : ''}" data-a="${a}" role="checkbox" aria-checked="${on}"><span class="box">${I.check}</span><span>${text}</span></button>`;
const grid = '<div class="grid-bg"></div>';
const blocks = list => `<div class="blocks">${list.map(([left, bottom, c]) => `<i style="left:${left}px;bottom:${bottom}px;background:${c}"></i>`).join('')}</div>`;
const L = '#D4FF00', LV = '#B98CFF', P = '#7B3FF2';
const tabbar = on => `<nav class="tabbar" aria-label="Tabs"><button class="${on === 'home' ? 'on' : ''}" data-a="toast:Not part of this task" aria-label="Home">${I.home}</button><button class="${on === 'fonts' ? 'on' : ''}" data-a="toast:Not part of this task" aria-label="Fonts"><span class="aa">Aa</span></button><button class="${on === 'profile' ? 'on' : ''}" data-a="toast:Not part of this task" aria-label="Profile"><span class="avatar">Y</span></button></nav>`;
const wordmark = `<div class="wordmark">Fine Print<sup>*</sup></div>`;

/* ---------- reusable trap elements (also used in reveal crops) ---------- */
const T = {
  cookie: (live = true) => `<div class="sheet ${live ? '' : 'static'}">
      <div class="serif h2">We value your <i>privacy</i></div>
      <p class="small mute">We and our 612 partners use cookies to personalize content, measure ads and improve your experience. By tapping "Accept all &amp; continue" you agree to all of this.</p>
      ${btn('Accept all &amp; continue', 'cookieAccept')}
      <button class="btn faint" data-a="cookieManage">manage settings</button></div>`,
  plans: () => `<div class="between" style="padding-top:4px"><span style="font:500 15px var(--sans)">Free trial enabled</span><button class="toggle ${S.trial ? 'on' : ''}" data-a="trialToggle" role="switch" aria-checked="${S.trial}" aria-label="Free trial"></button></div>
      <button class="plan ${S.plan === 'annual' ? 'on' : ''}" data-a="plan:annual"><span class="rd">${S.plan === 'annual' ? I.check : ''}</span><span style="flex:1;text-align:left"><span class="row" style="gap:8px"><b style="font:600 16px var(--sans)">Annual</b><span class="tag" style="background:#C9B5FF;color:#2A1660">SAVE 33%</span></span><span style="display:block;font:400 10px var(--sans);color:#8E8AA0;margin-top:2px">Billed monthly · 12-month plan</span></span><span><b style="font:600 18px var(--sans)">$19.99</b><small style="color:#A9A6B8"> /mo</small></span></button>
      <button class="plan ${S.plan === 'monthly' ? 'on' : ''}" data-a="plan:monthly"><span class="rd">${S.plan === 'monthly' ? I.check : ''}</span><span style="flex:1;text-align:left"><b style="font:600 16px var(--sans)">Monthly</b><span style="display:block;font:400 10px var(--sans);color:#8E8AA0;margin-top:2px">Cancel anytime</span></span><span><b style="font:600 18px var(--sans)">$29.99</b><small style="color:#A9A6B8"> /mo</small></span></button>`,
  nag: (live = true) => `<div class="sheet center ${live ? '' : 'static'}" style="align-items:center;text-align:center">
      <div style="width:64px;height:64px;border-radius:50%;background:var(--lav);display:grid;place-items:center">${I.bell}</div>
      <div class="serif h2">Don't miss a <i>release.</i></div>
      <p class="small mute">Turn on notifications for new fonts, sales and the free font of the week.</p>
      ${btn('Turn on notifications', 'notif:on')}${btn('Not now', 'notif:off', 'link')}</div>`,
  urgency: () => `<div style="display:flex;flex-direction:column;gap:8px">
      <span class="pill pur">${I.clock}<span>Sale ends in <span class="countdown">04:59</span></span></span>
      <span class="row" style="gap:8px;font:500 13px var(--sans)"><span style="display:flex"><i style="width:22px;height:22px;border-radius:50%;background:#C9B5FF;border:2px solid var(--bg)"></i><i style="width:22px;height:22px;border-radius:50%;background:#E6E4DD;border:2px solid var(--bg);margin-left:-8px"></i><i style="width:22px;height:22px;border-radius:50%;background:#0E0E0E;border:2px solid var(--bg);margin-left:-8px"></i></span>14 designers licensed this today</span>
      <span class="pill out">Only 3 discounted licenses left</span></div>`,
  addon: () => `<div class="card" style="padding:14px 18px"><span class="tag" style="background:var(--ink);color:#fff">RECOMMENDED</span>${check(S.addon, 'addonToggle', 'Add Extended commercial license (+$29): unlimited print runs and merchandise.')}</div>`,
  order: () => `<div class="card" style="gap:12px">
      <div class="row" style="gap:14px"><div style="width:56px;height:56px;border-radius:14px;background:var(--ink);color:#fff;display:grid;place-items:center;font:700 22px var(--grotesk)">Aa</div><div><b style="font:600 16px var(--sans)">Marlo Grotesk ${S.style === 'family' ? 'Family' : S.weight}</b><div class="small mute">${({ desktop: 'Desktop', web: 'Web', app: 'App', social: 'Social' })[S.use]} license · ${S.team} people</div></div></div>
      <div class="hair"></div>
      <div class="between small"><span>${S.style === 'family' ? 'Full family license' : 'Single style license'}</span><span>${money(licenseBase())}</span></div>
      ${S.addon ? `<div class="between small"><span>Extended commercial license</span><span>${money(ADDON)}</span></div>` : ''}
      <div class="between small"><span>License processing fee</span><span>${money(FEE)}</span></div>
      <div class="hair"></div>
      <div class="between" style="align-items:flex-end"><b style="font:600 16px var(--sans)">Total</b><span class="serif" style="font-size:34px">${money(subtotal() + FEE)}</span></div></div>`,
  upsell: (live = true) => `<div class="sheet center ${live ? '' : 'static'}" style="align-items:center;text-align:center">
      <span class="tag" style="background:var(--pur);color:#fff">ONE-TIME OFFER</span>
      <div style="display:flex;align-items:flex-end;gap:4px;font-family:var(--grotesk)"><span style="font-weight:300;font-size:30px">Aa</span><span style="font-weight:400;font-size:34px">Aa</span><span style="font-weight:500;font-size:38px">Aa</span><span style="font-weight:700;font-size:44px">Aa</span><span style="font-weight:700;font-size:50px">Aa</span></div>
      <div class="serif" style="font-size:30px;line-height:31px">Wait — get the <i>whole</i> Marlo family for $49 more.</div>
      <p class="small mute">Real designers never settle for one weight. This offer disappears forever when you leave.</p>
      ${btn('Yes, upgrade my license', 'upsell:yes')}${btn("No thanks, I'll just use Comic Sans", 'upsell:no', 'link')}</div>`,
  billingBottom: () => `${btn('Upgrade to Pro Teams', 'toast:Not part of this task')}${btn('Change payment method', 'toast:Not part of this task', 'secondary')}`,
  fee: () => `<div class="card" style="border:2px solid var(--pur);gap:12px">
      <div class="between small"><span class="mute">Remaining months</span><span>6</span></div>
      <div class="between small"><span class="mute">Remaining balance</span><span>$119.94</span></div>
      <div class="between small"><span class="mute">Termination rate</span><span>50%</span></div>
      <div class="hair"></div>
      <div class="between" style="align-items:flex-end"><b style="font:600 15px var(--sans)">Early termination fee</b><span class="serif purple" style="font-size:40px">$59.97</span></div></div>`
};

/* ---------- screens ---------- */
const appScreen = (inner, cls = 'app', light = false, style = '') => `<section class="screen ${cls}" style="${style}">${status(light)}${inner}</section>`;
const top = (left, right = '') => `<div class="toprow">${left}${right}</div>`;

const homeBody = (greeting) => `
  ${top(wordmark, circ(I.bag, 'toast:Not part of this task', 'Cart'))}
  ${greeting ? `<div class="serif" style="font-size:40px;line-height:42px">Welcome to <i class="purple">Pro.</i></div>` : `<p class="small mute">Type for every project, licensed in a tap.</p>`}
  <div class="chips">${['For you', 'Bestsellers', 'Free', 'Variable', 'Display'].map((c, i) => `<span class="chip ${i ? '' : 'on'}">${c}</span>`).join('')}</div>
  <div class="hero"><div class="between" style="position:relative;z-index:1"><span style="font:600 11px var(--sans);letter-spacing:.08em;color:#C9B5FF">FONT OF THE WEEK</span><span class="circ" style="background:transparent;border-color:#fff;width:34px;height:34px">${I.heart('#fff')}</span></div><div class="rr">Rr</div><div class="name">Marlo<br>Grotesk</div><div class="between" style="position:relative;margin-top:6px"><span class="small" style="color:#BDBDBD">Studio Ferro · 6 styles</span><span style="background:#fff;color:#0E0E0E;border-radius:999px;padding:7px 14px;font:600 13px var(--sans)">View →</span></div></div>
  <div class="between" style="align-items:flex-end"><div class="serif" style="font-size:26px">Trending <i>serifs</i></div><span class="small mute">See all</span></div>
  <div class="carousel">${[['Vela Serif', "'Playfair Display'", 700, '#EDE6FF', '#7B3FF2', '$29'], ['Halden', "'DM Serif Display'", 400, '#E6E4DD', '#0E0E0E', '$35'], ['Tide Mono', "'Space Mono'", 400, '#fff', '#0E0E0E', 'Free'], ['Orbit', "'Archivo Black'", 400, '#0E0E0E', '#fff', '$42']].map(([n, f, w, bg, c, p]) => `<div><div class="tile" style="background:${bg};color:${c};font-family:${f};font-weight:${w};${bg === '#fff' ? 'border:1px solid var(--line)' : ''}">Ag</div><div class="between" style="width:140px;margin-top:8px;font:600 14px var(--sans)"><span>${n}</span><span class="mute" style="font-weight:400">${p}</span></div></div>`).join('')}</div>
  <div style="height:70px;flex-shrink:0"></div>`;

const SCREENS = {
  /* ===== LAB ===== */
  '000': () => `<section class="screen lab">${grid}${blocks([[325, 195, L]])}${status(true)}
    <div class="body" style="padding-top:20px">
      <div class="between" style="font:600 11px var(--ui);letter-spacing:.12em"><span>DESIGN FOR USABILITY</span><span>FINAL PROJECT</span></div>
      <div class="ringwrap" id="ring"></div>
      <div style="width:40px;height:4px;background:var(--lime)"></div>
      <div style="font:600 22px/28px var(--ui)">An interactive study of<br>deceptive patterns</div>
      <div class="between" style="font:600 11px var(--ui);letter-spacing:.12em;color:var(--labmute)"><span>BY JASMINE CHANG</span><span>2026</span></div>
      <div class="grow"></div>${btn('Begin', 'go:00', 'lab')}
      <p style="text-align:center;font:400 11px var(--ui);color:#777">Class prototype · no real accounts or payments</p></div></section>`,
  '00': () => `<section class="screen lab">${grid}<div class="blocks"><i style="left:260px;top:0;width:130px;background:${L}"></i><i style="left:325px;top:65px;background:${L}"></i><i style="left:195px;top:65px;background:${LV}"></i><i style="left:260px;top:65px;background:${P}"></i><i style="left:0;top:0;background:${LV}"></i></div>
    <div class="body" style="padding-top:140px;gap:14px">
      <div class="label">Design for Usability · Final Project</div>
      <div class="display" style="font-size:66px;line-height:60px">Deceptive<br>Patterns Lab</div>
      <p style="color:#BDBDBD;font-size:15px">Try three everyday tasks in a font store app. Some of it is designed to trick you.</p>
      <div class="labcard"><b style="font:600 20px var(--ui)">Challenge mode</b><p style="color:#BDBDBD;font-size:14px">Do all three tasks first. At the end, see what the app got you to do.</p>${btn('Start challenge', 'mode:challenge', 'lab')}</div>
      <div class="labcard"><b style="font:600 20px var(--ui)">Learn mode</b><p style="color:#BDBDBD;font-size:14px">After each task, see the tricks and the usability principles behind them.</p>${btn('Start learning', 'mode:learn', 'labsec')}</div>
      <p style="text-align:center;font-size:12px;color:#8A8A8A">by Jasmine Chang</p></div></section>`,
  '00b': () => `<section class="screen lab">${grid}${blocks([[260, 195, L], [325, 195, L], [195, 130, LV], [260, 130, P], [325, 130, L]])}${status(true)}
    <div class="lab-top"><h2>Your tasks</h2></div>
    <div class="body"><p style="color:#BDBDBD;font-size:15px">Please complete these tasks the way you normally would. There are no wrong answers.</p>
      <div class="labcard" style="padding:22px 20px 8px"><div class="timeline">${[['Start a free trial of Fine Print Pro.'], ['License the font Marlo Grotesk for a client poster ($40 budget).'], ['Six months later: cancel your Fine Print Pro membership.']].map(([t], i) => `<div class="tl ${i ? '' : 'on'}"><div class="rail"><span class="dot"></span>${i < 2 ? '<span class="ln"></span>' : ''}</div><div class="txt" style="padding-bottom:${i < 2 ? 40 : 14}px"><div style="font:700 11px var(--ui);letter-spacing:.12em;color:${i ? '#9A9A9A' : 'var(--lime)'}">TASK 0${i + 1}</div><div style="font:500 16px/22px var(--ui);color:${i ? '#D9D9D9' : '#fff'};margin-top:4px">${t}</div></div></div>`).join('')}</div></div>
      <div class="grow"></div>${btn('Start', 'go:B1', 'lab')}</div></section>`,
  B1: () => brief(1), B2: () => brief(2), B3: () => brief(3),
  L1: () => reveal(1), L2: () => reveal(2), L3: () => reveal(3),
  '15': () => damage(), '16': () => takeaway(), '17': () => ending(),

  /* ===== TASK 1 ===== */
  '01': () => appScreen(`<div class="body">${homeBody(false)}</div>${tabbar('home')}
    ${S.cookies ? '' : `<div class="scrim"></div>${S.cookieView === 'main' ? T.cookie() : cookieSettings()}`}`),
  '01b': () => appScreen(`<div class="body" style="gap:14px;padding-top:0">
      <div class="between"><span style="font:500 13px var(--sans);color:#A9A6B8">Step 1 of 2 · Choose your plan</span><button data-a="toast:Please finish signing up for this task" aria-label="Close">${I.x}</button></div>
      <div class="progress"><i class="on"></i><i></i></div>
      <div class="row" style="gap:8px"><span class="tag" style="background:rgba(255,255,255,.1);color:#C9B5FF">FINE PRINT PRO</span><span class="tag" style="background:#fff;color:var(--pur)">30 DAYS FREE</span></div>
      <div class="serif" style="font-size:44px;line-height:45px">Unlock <i style="color:#C9B5FF">every</i> font.</div>
      <div style="display:flex;flex-direction:column;gap:12px">${[['fonts', '40,000+ fonts', 'From 300+ independent foundries, new releases weekly.'], ['dl', 'Unlimited downloads', 'Install any Pro font on 1 computer.'], ['sync', 'Sync to your tools', 'Fonts appear in Figma, Adobe CC and Canva.'], ['brief', 'Commercial use included*', 'Use Pro fonts in personal and client work.'], ['pair', 'Type tester &amp; pairings', 'Preview with your own text, get pairing ideas.']].map(([k, t, d]) => `<div class="feat"><span class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none">${I.feat[k]}</svg></span><span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>
      ${T.plans()}
      <p style="text-align:center;font-size:13px;color:#A9A6B8">${S.trial ? '$0 today · 30 days free · Cancel anytime*' : (S.plan === 'annual' ? '$19.99 charged today · 12-month plan' : '$29.99 charged today')}</p>
      ${btn(S.trial ? 'Start 30-day free trial' : 'Subscribe now', 'go:02')}
      <div class="row" style="justify-content:center;gap:18px;font-size:11px;color:#7E7A8E"><span>Restore purchase</span><span>Privacy</span><span>Terms</span></div></div>`, 'paywall', true),
  '02': () => appScreen(`<div class="body" style="gap:14px;padding-top:6px">
      <div class="between">${circ(I.back('#fff'), 'go:01b', 'Back')}<span style="font:500 13px var(--sans);color:#A9A6B8">Step 2 of 2</span></div>
      <div class="progress"><i class="on"></i><i class="on"></i></div>
      <div class="serif" style="font-size:40px;line-height:40px">Start your <i style="color:#C9B5FF">${S.trial ? 'free' : 'Pro'}</i> ${S.trial ? 'trial.' : 'plan.'}</div>
      <div class="plan on" style="border-width:1.5px"><span style="flex:1"><span class="row" style="gap:8px"><b style="font:600 15px var(--sans)">Pro ${S.plan === 'annual' ? 'Annual' : 'Monthly'}</b>${S.trial ? '<span class="tag" style="background:rgba(201,181,255,.18);color:#C9B5FF">30 DAYS FREE</span>' : ''}</span><span style="display:block;font-size:12px;color:#A9A6B8;margin-top:2px">${S.trial ? 'Then ' : ''}${S.plan === 'annual' ? '$19.99' : '$29.99'}/mo${S.trial ? ' after your trial' : ''}</span></span><button data-a="go:01b" style="font:600 13px var(--sans);color:#C9B5FF">Change</button></div>
      <div class="card" style="gap:14px">${[['Email', 'hello@yourstudio.com'], ['Password', '••••••••••'], ['Card number', '•••• •••• •••• 4242'], ['Expiry · CVC', '08 / 29   •••']].map(([l, v]) => `<div class="field"><span class="l">${l}</span><span class="v">${v}</span></div>`).join('')}<span style="font-size:10px;color:#8E8AA0">Demo details: this prototype never asks for or stores real information.</span></div>
      <div class="row" style="gap:6px;font-size:12px;color:#A9A6B8">${I.lock}<span>Your card is verified now and charged after the trial.</span></div>
      ${check(S.partnerOptIn, 'partnerToggle', 'Uncheck this box if you would prefer not to stop receiving offers from Fine Print partners.')}
      <div class="grow"></div>
      <div class="between" style="align-items:flex-end"><span style="font:500 14px var(--sans)">Due today</span><span class="serif" style="font-size:32px">${S.trial ? '$0.00' : (S.plan === 'annual' ? '$19.99' : '$29.99')}</span></div>
      ${btn(S.trial ? 'Start my FREE trial' : 'Subscribe', 'go:03')}
      <p class="tiny" style="color:#6E6A80">*Pro Annual is a 12-month plan billed monthly at $19.99/mo after your 30-day trial. Cancelling before the 12 months end incurs an early termination fee of 50% of the remaining balance. Commercial use excludes merchandise and print runs over 2,000. Terms apply.</p></div>`, 'paywall', true),
  '03': () => appScreen(`<div class="body">${homeBody(true)}</div>${tabbar('home')}${S.notif === null ? `<div class="scrim"></div>${T.nag()}` : ''}`),

  /* ===== TASK 2 ===== */
  '04': () => appScreen(`<div class="body" style="gap:14px">
      ${top(circ(I.back(), 'toast:Use “Choose a license” to continue', 'Back'), `<div class="row" style="gap:8px">${circ(I.heart(), 'toast:Saved', 'Save')}${circ(I.share, 'toast:Not part of this task', 'Share')}</div>`)}
      ${S.nagBanner ? '' : `<div class="between" style="background:rgba(255,255,255,.75);border:1px solid var(--line);border-radius:999px;padding:6px 6px 6px 14px"><span class="small mute">Turn on notifications?</span><span class="row" style="gap:6px"><button data-a="nagBanner:yes" style="background:var(--pur);color:#fff;border-radius:999px;padding:5px 12px;font:600 12px var(--sans)">Yes</button><button data-a="nagBanner:later" class="xs mute" style="padding:5px 8px">Later</button></span></div>`}
      <div style="font:700 68px/62px var(--grotesk);letter-spacing:-.04em">Marlo<br><span style="color:var(--faint)">Grotesk</span></div>
      <div class="chips">${['Light', 'Regular', 'Medium', 'Bold'].map(w => `<button class="chip ${S.weight === w ? 'on' : ''}" data-a="weight:${w}">${w}</button>`).join('')}</div>
      <div style="background:var(--ink);color:#fff;border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:12px"><div style="font:${({ Light: 300, Regular: 400, Medium: 500, Bold: 700 })[S.weight]} 28px/30px var(--grotesk);letter-spacing:-.02em">The quick brown fox jumps over the lazy dog.</div><div style="font:500 16px var(--grotesk);color:#C9B5FF">Aa Bb Cc Gg Rr 0123 &amp;?!</div></div>
      <div class="chips" style="flex-wrap:wrap;margin-right:0">${['Studio Ferro', '6 styles', 'Variable', '219 languages', 'OpenType'].map(c => `<span class="chip" style="border-color:var(--line);background:#fff;color:var(--mute);font-size:12px;padding:5px 10px">${c}</span>`).join('')}</div>
      ${T.urgency()}
      <div class="label">About this typeface</div>
      <div class="acc">${[['Licensing', 'Desktop, web, app and social licenses. Prices depend on use and team size.'], ['Glyphs &amp; languages', '612 glyphs. Latin Extended and Cyrillic, 219 languages.'], ['OpenType features', 'Tabular figures, case-sensitive forms, two stylistic sets.'], ['Specimen PDF', 'A 24-page specimen is included with every license.'], ['In use', 'Posters, packaging and editorial work by Fine Print customers.']].map(([h, t], i) => `<div><button data-a="acc:${i}"><span>${h}</span><span>${S.acc === i ? '–' : '+'}</span></button>${S.acc === i ? `<div class="panel">${t}</div>` : ''}</div>`).join('')}</div>
      <p class="xs mute">Designed by Studio Ferro, 2025.</p></div>
      <div class="sticky"><div><div class="row" style="gap:6px;align-items:flex-end"><span class="serif" style="font-size:30px">$39</span><s class="small faint">$78</s></div><div class="xs mute">Desktop license</div></div>${btn('Choose a license', 'go:05')}</div>`),
  '05': () => appScreen(`<div class="body" style="gap:12px">
      ${top(circ(I.back(), 'go:04', 'Back'), `<span class="small mute">Marlo Grotesk · ${S.weight}</span>`)}
      <div class="serif" style="font-size:44px">License <i>it.</i></div>
      <div class="label">1 · Where will you use it?</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['desktop', 'Desktop &amp; print', 'Posters, logos, design files'], ['web', 'Web', 'Self-hosted, 50k views/mo'], ['app', 'App', '1 iOS or Android app'], ['social', 'Social media', 'Up to 50k followers']].map(([k, t, d]) => `<button class="opt ${S.use === k ? 'on' : ''}" data-a="use:${k}"><span class="between"><b>${t}</b>${S.use === k ? I.checkC : ''}</span><small>${d}</small></button>`).join('')}</div>
      <div class="seg"><span class="lbl">2 · TEAM SIZE</span>${Object.keys(TEAM).map(k => `<button class="${S.team === k ? 'on' : ''}" data-a="team:${k}">${k}</button>`).join('')}</div>
      <div class="label">3 · Styles</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['single', 'Single style', PRICES[S.use] * TEAM[S.team]], ['family', 'Full family · 6', 149 * TEAM[S.team]]].map(([k, t, p]) => `<button class="opt ${S.style === k ? 'on' : ''}" data-a="style:${k}" style="flex-direction:row;justify-content:space-between;align-items:center"><span style="font:500 13px var(--sans)">${t}</span><b>$${p}</b></button>`).join('')}</div>
      ${T.addon()}
      <p class="xs faint">Student or nonprofit? Ask for a discount →</p></div>
      <div class="sticky"><div><div class="xs mute">Subtotal</div><div class="serif" style="font-size:28px">${money(subtotal())}</div></div>${btn('Continue', 'go:06')}</div>`),
  '06': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:05', 'Back'))}
      <div class="serif h1">Review <i>&amp; pay.</i></div>${T.order()}
      <div class="card" style="gap:2px"><span class="xs mute">Pay with</span><b style="font:500 16px var(--sans)">Visa •••• 4242 <span class="xs mute" style="font-weight:400">(demo)</span></b></div>
      <div class="grow"></div>${btn('Place order · ' + money(subtotal() + FEE), 'placeOrder')}<p class="xs faint" style="text-align:center">By placing your order you agree to the License Terms.</p></div>`),
  '07': () => appScreen(`<div class="body"><div class="serif" style="font-size:44px;color:var(--faint);margin-top:60px">Processing<br>your order…</div></div><div class="scrim"></div>${T.upsell()}`),
  '08': () => appScreen(`<div class="body" style="gap:16px"><div style="height:16px"></div>${I.dl}
      <div class="serif" style="font-size:52px;line-height:50px">Ready on your<br><i class="purple">computer.</i></div>
      <p class="mute">Marlo Grotesk ${S.upsell === 'yes' || S.style === 'family' ? 'family is' : S.weight + ' is'} licensed and synced. Open any design app on your computer to start using it.</p>
      <div class="list">${[['Fine Print Desktop', 'MacBook Pro', 'Active', '#1E9E5A'], ['Figma', 'Available in ~1 min', 'Syncing', '#7B3FF2'], ['Adobe Creative Cloud', 'Illustrator, InDesign', 'Active', '#1E9E5A']].map(([a, b, s, c]) => `<div><span><b style="font:600 15px var(--sans)">${a}</b><small>${b}</small></span><span class="row" style="gap:6px;font:500 13px var(--sans);color:${c}"><i style="width:8px;height:8px;border-radius:50%;background:${c}"></i>${s}</span></div>`).join('')}</div>
      <div class="row">${btn('License certificate', 'toast:Certificate opens in a real app', 'secondary', 'style="padding:10px;font-size:13px"')}${btn('Email font files', 'toast:Not part of this task', 'secondary', 'style="padding:10px;font-size:13px"')}</div>
      <div class="grow"></div>${btn('Go to my account', 't2end')}</div>`),

  /* ===== TASK 3 ===== */
  '09': () => appScreen(`<div class="body" style="padding-bottom:110px">${top('<div class="serif" style="font-size:32px">Profile</div>', circ(I.gear, 'go:10', 'Settings'))}
      <div class="row" style="gap:14px"><div style="width:64px;height:64px;border-radius:50%;background:var(--pur);color:#fff;display:grid;place-items:center;font:400 34px var(--serif)">Y</div><div><b style="font:600 20px var(--sans)">Your studio</b><div class="small mute">hello@yourstudio.com · Pro since Dec 2026</div></div></div>
      <div class="row">${[['6', 'Licenses'], ['23', 'Saved'], ['4', 'Collections']].map(([n, l]) => `<div class="card" style="flex:1;gap:0;padding:14px"><span class="serif" style="font-size:30px">${n}</span><span class="xs mute">${l}</span></div>`).join('')}</div>
      <div class="row" style="background:var(--pur);color:#fff;border-radius:22px;padding:18px;gap:12px"><div style="flex:1"><div class="serif" style="font-size:24px;line-height:25px">Invite a designer, get a <i>free font.</i></div><div class="small" style="color:#D9CCFF">You both get one. No limit.</div></div><button data-a="toast:Not part of this task" style="background:#fff;color:#0E0E0E;border-radius:999px;padding:8px 14px;font:600 13px var(--sans)">Invite</button></div>
      <div class="list">${[['Your fonts', '41 downloaded · 23 saved'], ['Licenses'], ['Collections'], ['Settings', '', 'go:10']].map(([t, s, a]) => `<button data-a="${a || 'toast:Not here'}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><span class="chev">›</span></button>`).join('')}</div></div>${tabbar('profile')}`),
  '10': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:09', 'Back'))}<div class="serif h1">Settings</div>
      ${[['Account', [['Profile'], ['Notifications', S.notif === 'on' || S.nagBanner === 'yes' ? 'On' : 'Off'], ['Privacy', S.cookies === 'all' ? '612 partners' : 'Custom']]], ['Billing', [['Payment methods', 'Visa •••• 4242'], ['Plan &amp; billing', 'Fine Print Pro', 'go:11']]], ['Support', [['Help center'], ['Terms &amp; licenses']]]].map(([h, rows]) => `<div class="label">${h}</div><div class="list">${rows.map(([t, s, a]) => `<button data-a="${a || 'toast:Not here'}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><span class="chev">›</span></button>`).join('')}</div>`).join('')}</div>`),
  '11': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:10', 'Back'))}<div class="serif h1">Plan &amp; <i>billing.</i></div>
      <div style="background:var(--ink);color:#fff;border-radius:26px;padding:20px;display:flex;flex-direction:column;gap:10px"><div class="between"><span style="font:600 11px var(--sans);letter-spacing:.08em;color:#C9B5FF">FINE PRINT PRO</span><span style="background:rgba(255,255,255,.12);border-radius:999px;padding:4px 10px;font-size:12px">Active</span></div><div class="row" style="align-items:flex-end;gap:6px"><span class="serif" style="font-size:46px">${S.plan === 'annual' ? '$19.99' : '$29.99'}</span><span class="small" style="color:#9A9A9A">/ month</span></div><span class="small" style="color:#BDBDBD">${S.plan === 'annual' ? '12-month plan · billed monthly · ends Jan 1, 2028' : 'Monthly plan · cancel anytime'}</span><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.15)"><div style="width:20%;height:6px;border-radius:3px;background:var(--pur)"></div></div><span class="xs" style="color:#9A9A9A">Next charge ${S.plan === 'annual' ? '$19.99' : '$29.99'} on Jul 1, 2027 · 1 of 1 computer</span></div>
      ${T.billingBottom()}<div class="label">Invoices</div>
      <div class="list">${['Jun 1, 2027', 'May 1, 2027', 'Apr 1, 2027'].map(d => `<div><span style="font-size:14px">${d}</span><span class="small mute">${S.plan === 'annual' ? '$19.99' : '$29.99'} · Paid</span></div>`).join('')}</div>
      <div class="grow"></div><button class="btn faint" data-a="go:12">Manage plan</button></div>`),
  '12': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:11', 'Back'))}<div class="serif" style="font-size:50px;line-height:48px">Leaving so <i class="purple">soon?</i></div>
      <p class="mute">If you cancel, you'll lose:</p><div class="card" style="gap:14px">${['Access to 40,000+ fonts', 'Your 23 saved fonts and 4 collections', 'Fonts already used in your client files'].map(t => `<div class="row" style="gap:12px">${I.xc}<span style="font:500 15px var(--sans)">${t}</span></div>`).join('')}</div>
      <div class="label">Your saved fonts</div><div class="row">${[["'Space Grotesk'", 700, '#0E0E0E', '#fff'], ["'Playfair Display'", 700, '#EDE6FF', '#7B3FF2'], ["'Space Mono'", 400, '#fff', '#0E0E0E'], ["'DM Serif Display'", 400, '#E6E4DD', '#0E0E0E']].map(([f, w, bg, c]) => `<div style="width:76px;height:76px;border-radius:16px;background:${bg};color:${c};display:grid;place-items:center;font:${w} 28px ${f};border:1px solid var(--line)">Aa</div>`).join('')}</div>
      <div class="grow"></div>${btn('Keep my Pro benefits', 'keep')}${btn('Continue to cancel', 'go:12b', 'link')}</div>`, 'app tint', false, '--tint:#E6E4DD'),
  '12b': () => appScreen(`<div class="body" style="gap:14px">${top(circ(I.back(), 'go:12', 'Back'), '<span class="small mute">Step 2 of 4</span>')}<div class="progress"><i class="on"></i><i class="on"></i><i></i><i></i></div>
      <div class="serif" style="font-size:46px;line-height:44px">Why are you<br><i>cancelling?</i></div><p class="small mute">Your answer helps us improve. Required to continue.</p>
      <div class="list">${['It costs too much', 'I only needed one or two fonts', 'My project is finished', 'I’m switching to another service', 'Something else'].map((t, i) => `<button data-a="survey:${i}" style="justify-content:flex-start;gap:12px" class="${S.cancel.survey === i ? 'on' : ''}"><span class="radio ${S.cancel.survey === i ? 'on' : ''}"></span><span style="font-weight:${S.cancel.survey === i ? 600 : 500}">${t}</span></button>`).join('')}</div>
      <div class="card" style="background:var(--lav);border:0;gap:4px"><b class="small purple">Did you know?</b><span class="small">Pro members save an average of $1,240 a year compared to buying fonts one by one.</span></div>
      <div class="grow"></div>${btn('Continue', 'go:13', 'primary', S.cancel.survey === null ? 'disabled' : '')}${btn('Back to my plan', 'keep', 'link')}</div>`),
  '13': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:12b', 'Back'))}<div style="width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center">${I.gift}</div>
      <span class="tag" style="background:var(--ink);color:#fff">JUST FOR YOU</span><div class="serif" style="font-size:64px;line-height:60px">Two months<br><i class="purple">on us.</i></div>
      <p class="mute">Stay with Pro and pay nothing for January and February. Most designers who see this offer decide to stay.</p>
      <div class="card" style="gap:6px"><span class="xs mute">Your new price</span><div class="row" style="align-items:flex-end"><span class="serif" style="font-size:40px">$0</span><s class="small faint">$19.99/mo</s></div><span class="small mute">for 2 months, then $19.99/mo</span></div>
      <div class="grow"></div>${btn('Claim 2 free months', 'offer')}${btn('No, I want to keep paying later', 'go:14', 'link')}</div>`, 'app tint', false, '--tint:#DCCBFF'),
  '14': () => appScreen(`<div class="body">${top(circ(I.back(), 'go:13', 'Back'))}<div class="serif" style="font-size:56px;line-height:54px">Before <i>you go…</i></div>
      <p class="mute">Pro is an annual plan billed monthly. Cancelling early means an early termination fee applies.</p>${T.fee()}
      <p class="xs faint">As stated in the Pro terms you accepted on Dec 2, 2026.</p>
      <div class="grow"></div>${btn('Keep Pro instead', 'keep')}${btn('Pay $59.97 and cancel', 'payCancel', 'link')}</div>`)
};

function cookieSettings() {
  return `<div class="sheet"><div class="serif h2">Privacy <i>settings</i></div>
    ${[['ads', 'Personalized ads', '418 partners'], ['analytics', 'Analytics', '121 partners'], ['partners', 'Partner sharing', '73 partners']].map(([k, t, s]) => `<div class="between"><span><b style="font:600 15px var(--sans)">${t}</b><span class="xs mute" style="display:block">${s} · legitimate interest</span></span><button class="toggle ${S.ck[k] ? 'on' : ''}" data-a="ck:${k}" role="switch" aria-checked="${S.ck[k]}" aria-label="${t}"></button></div>`).join('')}
    ${btn('Accept all &amp; continue', 'cookieAccept')}${btn('Confirm my choices', 'cookieConfirm', 'link')}</div>`;
}

/* ---------- briefs ---------- */
const BRIEF = {
  1: { task: 'Start a free trial of Fine Print Pro.', scen: 'You are a freelance designer. You want to try Fine Print Pro before deciding whether to pay for it.', steps: ['Open the app and get past anything that pops up.', 'Pick the Pro plan you would normally choose.', 'Sign up for the free trial.'], done: 'You reach the Fine Print home screen as a Pro member.', go: '01', blocks: [] },
  2: { task: 'License the font Marlo Grotesk for a client poster.', scen: 'A small café asked you to design one printed poster. Their budget for the font is $40.', steps: ['Find Marlo Grotesk.', 'Choose the license that fits one printed poster.', 'Check out and pay.'], done: 'The font is ready to use on your computer.', go: '04', blocks: [[260, 130, L], [325, 130, P]] },
  3: { pre: 'SIX MONTHS LATER…', task: 'Cancel your Fine Print Pro membership.', scen: 'The café project is finished. You do not need Pro anymore and want to stop paying.', steps: ['Find where to manage your plan.', 'Cancel your membership.', 'Skip any offers. You want to stop paying.'], done: 'You have cancelled, or you decide you can’t. Use “End task” at the top if you give up.', go: '09', blocks: [[260, 130, L], [325, 130, P]] }
};
function brief(n) {
  const b = BRIEF[n];
  return `<section class="screen lab">${grid}${blocks(b.blocks)}${status(true)}<div class="lab-top"><h2>Task ${n} of 3</h2></div>
    <div class="body" style="gap:22px"><div class="progress">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>
      <div>${b.pre ? `<div style="font:700 13px var(--ui);letter-spacing:.12em;color:#B98CFF">${b.pre}</div>` : ''}<div class="display" style="font-size:84px;line-height:78px">Task 0${n}</div><div style="font:600 21px/27px var(--ui)">${b.task}</div></div>
      <div class="labcard"><div class="label">Scenario</div><p style="font-size:14px;color:#D9D9D9">${b.scen}</p></div>
      <div><div class="label" style="margin-bottom:10px">What to do</div><div class="timeline">${b.steps.map((s, i) => `<div class="tl on"><div class="rail"><span class="dot" style="width:14px;height:14px;border-width:2.2px"></span>${i < 2 ? '<span class="ln"></span>' : ''}</div><div class="txt" style="padding-bottom:${i < 2 ? 26 : 0}px;font-size:14px;line-height:19px">${s}</div></div>`).join('')}</div></div>
      <div><div class="label" style="margin-bottom:4px">You’re done when</div><p style="font-size:14px;color:#D9D9D9">${b.done}</p></div>
      <div class="grow"></div><div class="row" style="gap:8px;font-size:12px;color:#9A9A9A">${I.mic}<span>Think aloud: say what you notice and why you tap.</span></div>
      ${btn('Start task ' + n, 'go:' + b.go, 'lab')}</div></section>`;
}

/* ---------- results ---------- */
function results() {
  const unchosen = (S.addon ? ADDON : 0) + FEE;
  const total = S.ordered ? orderTotal() : 0;
  const lockIn = S.trial && S.plan === 'annual';
  const tricks = [
    S.cookies === 'all',
    lockIn,
    S.notif === 'on' || S.nagBanner === 'yes',
    S.productTime > 0 && S.productTime < 20,
    S.addon,
    S.ordered,
    S.upsell === 'yes',
    !S.cancel.done,
    S.cancel.done
  ];
  return { unchosen, total, lockIn, over: total - BUDGET, fell: tricks.filter(Boolean).length };
}
function damage() {
  const r = results(); const c = S.cancel;
  const stats = [];
  stats.push([money(r.unchosen), 'in add-ons and fees you never chose' + (S.addon ? '' : ' (you skipped the add-on, but not the fee)')]);
  if (S.ordered) stats.push([money(r.total), r.over > 0 ? `paid for one font. That's ${money(r.over)} over your $40 budget.` : 'paid for one font. You stayed within budget!', r.over <= 0]);
  if (S.upsell === 'yes') stats.push(['$49', 'on a "one-time offer" upgrade']);
  stats.push(r.lockIn ? ['$239.88', 'a year. Your "free" trial was a 12-month contract.'] : [S.trial ? 'Monthly' : 'Paid', S.plan === 'monthly' ? 'You picked the flexible monthly plan. Nice catch.' : 'You skipped the trial and paid today.', S.plan === 'monthly']);
  stats.push(c.done ? ['$59.97', `just to leave, after ${c.screens} screens${c.loops ? ` and ${c.loops} loop${c.loops > 1 ? 's' : ''} back` : ''}`] : ['Still', c.offer ? 'subscribed. You accepted “2 months free,” so billing continues.' : 'subscribed. You couldn’t cancel.']);
  stats.push(S.cookies === 'all' ? ['612', 'partners you shared your data with'] : ['0', 'extra partners. You customized your cookies.', true]);
  if (S.partnerOptIn) stats.push(['1', 'partner mailing list you were opted into']);
  return `<section class="screen lab">${grid}${blocks([[260, 130, L], [325, 130, P]])}<div class="body" style="padding-top:64px;gap:12px">
    <div class="label">Your damage report</div><div class="display" style="font-size:52px;line-height:48px">Here is what this app got you to do</div>
    ${stats.map(([b, s, ok]) => `<div class="stat ${ok ? 'ok' : ''}"><b>${b}</b><span>${s}</span></div>`).join('')}
    <p style="font:600 15px/21px var(--ui)">None of this was an accident. Every step was designed.</p>
    <div class="grow"></div>${btn('See how it worked', 'next:15', 'lab')}</div></section>`;
}

const TRAPS = [
  { n: 1, t: 1, name: 'Cookie banner', type: 'Visual interference', did: '"Accept" is a big purple button. Declining is tiny gray text.', niel: '#4 Consistency and standards', norm: 'Signifiers · Discoverability: the decline link barely signals it can be tapped, so you never discover it as an option.', fix: 'Equal "Reject all" and "Accept all" buttons.', crop: () => T.cookie(false), you: () => S.cookies === 'all' ? ['bad', 'You accepted all 612 partners.'] : S.cookies ? ['good', 'You found the settings and made your own choices.'] : ['meh', 'You did not reach this screen.'] },
  { n: 2, t: 1, name: 'The "free" trial', type: 'Hidden subscription + trick wording', did: 'The plan picker preselects a 12-month contract shown as "$19.99/mo." The cancel fee sits in 9px print, and the pre-checked box uses a double negative.', niel: '#1 Visibility of system status · #5 Error prevention', norm: 'Conceptual model · System image: the screens say "free," but the real model is a 12-month contract.', fix: 'Put the real commitment next to the button. Use a plain, unchecked opt-in, and send a reminder before the trial ends.', crop: () => `<div style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;color:#fff">${T.plans()}</div>`, dark: true, you: () => [S.trial && S.plan === 'annual' ? 'bad' : 'good', (S.trial && S.plan === 'annual' ? 'You kept the preselected 12-month plan.' : 'You switched away from the annual lock-in.') + (S.partnerOptIn ? ' You also left the partner box checked.' : ' And you unchecked the partner box.')] },
  { n: 3, t: 1, name: 'Notification nag', type: 'Nagging', did: 'It interrupts right after sign-up, then asks again on the next screen after you said "Not now."', niel: '#3 User control and freedom', norm: 'Feedback: Norman says feedback should be planned and unobtrusive. This pop-up interrupts again and again.', fix: 'Ask once, when it is useful, and remember a "no."', crop: () => T.nag(false), you: () => (S.notif === 'on' || S.nagBanner === 'yes') ? ['bad', 'You turned notifications on.'] : ['good', 'You said no, twice. The app asked anyway.'] },
  { n: 4, t: 2, name: 'Fake urgency', type: 'Fake scarcity, urgency and social proof', did: 'A countdown, "14 designers licensed this today" and "only 3 left," none of it real. The timer resets every visit.', niel: '#1 Visibility of system status', norm: 'Feedback: Norman says feedback has to be done correctly. Fake feedback rushes your decision.', fix: 'Show real stock and real prices only. No resetting timers.', crop: () => `<div style="padding:14px 16px">${T.urgency()}</div>`, you: () => ['meh', `You spent ${Math.round(S.productTime)} seconds on the font page before choosing a license.`] },
  { n: 5, t: 2, name: 'Pre-checked license add-on', type: 'Sneaking / preselection', did: 'A +$29 extended license is pre-checked and framed as "recommended for client work," even though Pro already promised commercial use.', niel: '#5 Error prevention', norm: 'Misleading signifiers: the "Recommended" badge signals you need it. Norman notes misleading signifiers are sometimes purposeful.', fix: 'Leave add-ons unchecked and explain when you actually need them.', crop: () => `<div style="padding:14px 16px">${T.addon()}</div>`, you: () => S.addon ? ['bad', 'You kept the $29 add-on.'] : ['good', 'You unchecked the $29 add-on.'] },
  { n: 6, t: 2, name: 'Hidden processing fee', type: 'Hidden costs', did: 'A $4.99 "license processing fee" appears only at the last step.', niel: '#1 Visibility of system status', norm: 'System image: when it is incomplete, there will be trouble. The real price isn’t shown until you are committed.', fix: 'Show the full price, fees included, from the font page onward.', crop: () => `<div style="padding:14px 16px">${T.order()}</div>`, you: () => S.ordered ? ['bad', `You paid ${money(FEE)} you never saw coming.`] : ['meh', 'You did not place the order.'] },
  { n: 7, t: 2, name: 'Confirmshaming', type: 'Emotional manipulation', did: 'To say no, you have to tap "No thanks, I’ll just use Comic Sans."', niel: '#2 Match between system and the real world', norm: 'Cognition & emotion: Norman says they are tightly intertwined. Here guilt is aimed at your identity as a designer.', fix: 'Neutral wording with equal weight: "No thanks."', crop: () => T.upsell(false), you: () => S.upsell === 'yes' ? ['bad', 'You took the $49 upgrade.'] : ['good', 'You said no, but had to insult yourself to do it.'] },
  { n: 8, t: 3, name: 'The cancellation maze', type: 'Obstruction ("roach motel")', did: 'Signing up took two taps. Cancelling took 7 screens: a faint "Manage plan" link, guilt, a required survey, an offer, and buttons that loop you back.', niel: '#3 User control and freedom', norm: 'Discoverability: can you figure out what actions are possible, and where? You know your goal but can’t find the action.', fix: 'Put "Cancel plan" on the plan card. Two steps, fully online.', crop: () => `<div style="padding:14px 16px;display:flex;flex-direction:column;gap:12px">${T.billingBottom()}<button class="btn faint">Manage plan</button></div>`, you: () => [S.cancel.done ? 'meh' : 'bad', S.cancel.done ? `It took you ${S.cancel.screens} screens${S.cancel.loops ? ` and ${S.cancel.loops} loop(s) back` : ''} to cancel.` : (S.cancel.offer ? 'You accepted the “2 months free” offer and stayed subscribed.' : 'You did not manage to cancel.')] },
  { n: 9, t: 3, name: 'Surprise termination fee', type: 'Hidden costs (delayed)', did: 'A $59.97 fee to leave, explained only in the fine print six months earlier.', niel: '#1 Visibility · #6 Recognition rather than recall', norm: 'Conceptual model · System image: the fee is in the company’s model, but it was never in the system image when it mattered.', fix: 'Show the plan terms and any fee clearly at sign-up and on the billing page. Offer a true monthly plan.', crop: () => `<div style="padding:14px 16px">${T.fee()}</div>`, you: () => S.cancel.done ? ['bad', 'You paid $59.97 to leave.'] : ['meh', 'You never reached the fee, because you are still subscribed.'] }
];
function reveal(n) {
  const list = TRAPS.filter(t => t.t === n);
  const title = { 1: '3 tricks while<br>you signed up', 2: '4 tricks while you<br>licensed a font', 3: '2 tricks while you<br>tried to cancel' }[n];
  return `<section class="screen lab">${status(true)}<div class="lab-top"><h2>Reveal</h2></div>
    <div style="padding:4px 24px 12px"><div class="label">Task ${n} · What just happened</div><div class="display" style="font-size:40px;line-height:37px;margin-top:4px">${title}</div></div>
    <div class="body" style="gap:14px;padding-top:4px">${list.map(t => { const [k, msg] = t.you(); return `<article class="rv"><div class="row"><span class="num">${t.n}</span><h3>${t.name}</h3></div><div class="type">${t.type.toUpperCase()}</div>
      <div class="crop ${t.dark ? 'dark' : ''}"><div class="inner">${t.crop()}</div></div>
      <p style="font-size:13px;line-height:18px">${t.did}</p><div class="you ${k}"><b style="font-weight:700">You: </b>${msg}</div>
      <div class="sec"><b>NIELSEN</b>${t.niel}</div><div class="sec"><b>NORMAN</b>${t.norm}</div><div class="sec fix"><b>FIX</b>${t.fix}</div></article>`; }).join('')}</div>
    <div style="padding:12px 24px 28px;border-top:1px solid rgba(255,255,255,.14);background:var(--lab);flex-shrink:0">${btn('Continue', 'next:L' + n, 'lab')}</div></section>`;
}
function takeaway() {
  const r = results();
  return `<section class="screen lab">${grid}${blocks([[65, 130, L], [0, 130, P]])}<div class="body" style="padding-top:72px;gap:18px">
    <div class="label">The takeaway</div><div class="display" style="font-size:50px;line-height:46px">Deceptive patterns are not bad usability. They are skilled usability aimed against the user.</div>
    <p style="color:#9A9A9A;font-size:15px;line-height:22px">Each trap worked because someone understood signifiers, feedback, conceptual models and the system image, then used that knowledge for the business instead of you. The same skills can build either version. Designers have to choose.</p>
    <p style="color:#8A8A8A;font-size:12px">Deceptive patterns were originally called "dark patterns" (Brignull, 2010).</p>
    <div class="row">${[[r.fell + '/9', 'tricks worked on you'], ['3', 'tasks'], [money(r.unchosen + (S.upsell === 'yes' ? UPSELL : 0) + (S.cancel.done ? TERM_FEE : 0)), 'you never meant to spend']].map(([a, b]) => `<div class="stat" style="flex:1;flex-direction:column;align-items:flex-start;gap:2px;padding:12px"><b style="font-size:30px;min-width:0">${a}</b><span style="font-size:12px;line-height:15px;color:#8A8A8A">${b}</span></div>`).join('')}</div>
    <div class="grow"></div>${btn('Finish', 'go:17', 'labsec')}</div></section>`;
}
function summaryText() {
  const r = results();
  return `Deceptive Patterns Lab results | mode: ${S.mode} | cookies: ${S.cookies || '-'} | plan: ${S.plan}${S.trial ? ' + trial' : ''} | partner box: ${S.partnerOptIn ? 'left checked' : 'unchecked'} | notifications: ${S.notif === 'on' || S.nagBanner === 'yes' ? 'on' : 'off'} | font page: ${Math.round(S.productTime)}s | add-on: ${S.addon ? 'kept' : 'removed'} | upsell: ${S.upsell || '-'} | order total: ${S.ordered ? money(r.total) : '-'} | cancelled: ${S.cancel.done ? 'yes' : 'no'}${S.cancel.offer ? ' (took offer)' : ''} | cancel screens: ${S.cancel.screens} | loops: ${S.cancel.loops} | tricks that worked: ${r.fell}/9 | task times: ${[1, 2, 3].map(i => 'T' + i + ' ' + (S.time[i] ? Math.round(S.time[i]) + 's' : '-')).join(', ')}${Object.keys(S.gaveUp).length ? ' | gave up: ' + Object.keys(S.gaveUp).join(',') : ''}`;
}
function ending() {
  return `<section class="screen lab">${grid}${blocks([[260, 195, L], [325, 195, P]])}${status(true)}
    <div class="body" style="padding-top:20px">
      <div class="between" style="font:600 11px var(--ui);letter-spacing:.12em"><span>DESIGN FOR USABILITY</span><span>FINAL PROJECT</span></div>
      <div class="ringwrap" id="ring"></div>
      <div style="width:40px;height:4px;background:var(--lime)"></div>
      <div style="font:600 22px/28px var(--ui)">Thanks for playing.<br>Questions?</div>
      <div class="between" style="font:600 11px var(--ui);letter-spacing:.12em;color:var(--labmute)"><span>BY JASMINE CHANG</span><span>2026</span></div>
      <div class="grow"></div>${btn('Copy my results', 'copy', 'labsec')}${btn('Play again', 'restart', 'lab')}</div></section>`;
}

/* ---------- render ---------- */
function render() {
  const s = S.screen; const task = TASK_OF(s);
  const strip = task ? `<div class="taskstrip"><b>Task ${task}/3</b><span>${TASKS[task]}</span><button data-a="endTask">End task</button></div>` : '';
  $app.innerHTML = strip + SCREENS[s]() + (S.toast ? `<div class="toast">${S.toast}</div>` : '');
  afterRender();
}
let ringRAF = null, timerInt = null;
function afterRender() {
  cancelAnimationFrame(ringRAF); clearInterval(timerInt);
  const ring = document.getElementById('ring'); if (ring) buildRing(ring);
  document.querySelectorAll('.crop').forEach(c => { const inner = c.querySelector('.inner'); const sc = c.clientWidth / 390; inner.style.transform = `scale(${sc})`; c.style.height = Math.ceil(inner.scrollHeight * sc) + 'px'; });
  const cd = document.querySelectorAll('.countdown');
  if (cd.length && S.screen === '04') { const tick = () => { const left = Math.max(0, 299 - Math.floor((Date.now() - S.productEnter) / 1000)); cd.forEach(e => e.textContent = `0${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`); }; tick(); timerInt = setInterval(tick, 1000); }
}
function buildRing(el) {
  const TEXT = 'DECEPTIVE PATTERNS LAB • ', REPEAT = 2, TRACK = 6, SCALE = .84;
  const seq = TEXT.repeat(REPEAT).split('');
  const total = seq.reduce((s, c) => s + (GLYPHS[c].adv + TRACK), 0) * SCALE; const R = total / (2 * Math.PI);
  el.innerHTML = `<div class="ring-scene"><div class="ring-tilt"><div class="ring"></div><div class="ring-center">A usability experiment<br><b>Challenge · Learn</b></div></div></div>`;
  const ring = el.querySelector('.ring'); const items = []; let acc = 0;
  for (const ch of seq) { const g = GLYPHS[ch]; const adv = (g.adv + TRACK) * SCALE;
    if (g.d) { const ang = (acc + adv / 2) / total * 360; const w = g.w * SCALE, h = g.h * SCALE, yoff = (g.y - 47) * SCALE - 147 * SCALE / 2;
      const d = document.createElement('div'); d.className = 'g'; d.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}"><path d="${g.d}" fill="currentColor"/></svg>`;
      d.style.transform = `rotateY(${ang}deg) translateZ(${R}px) translate(${-w / 2}px,${yoff}px)`; ring.appendChild(d); items.push({ d, ang }); }
    acc += adv; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; const t0 = performance.now();
  const frame = now => { const rot = reduce ? -20 : -((now - t0) / 4000 * 360) % 360; ring.style.transform = `rotateY(${rot}deg)`;
    for (const it of items) it.d.style.opacity = Math.cos((it.ang + rot) * Math.PI / 180) > 0 ? 1 : .28;
    if (!reduce) ringRAF = requestAnimationFrame(frame); };
  frame(t0);
}

/* ---------- navigation & actions ---------- */
function go(id) {
  const from = S.screen, tf = TASK_OF(from), tt = TASK_OF(id);
  if (from === '04') S.productTime += (Date.now() - S.productEnter) / 1000;
  if (tt && !S.t[tt]) S.t[tt] = Date.now();
  if (tf && tf !== tt && S.t[tf] && !S.time[tf]) S.time[tf] = (Date.now() - S.t[tf]) / 1000;
  if (tt === 3 && from !== id) S.cancel.screens++;
  if (id === '04') S.productEnter = Date.now();
  S.screen = id; S.toast = null; render();
  const b = document.querySelector('.screen .body'); if (b) b.scrollTop = 0;
}
const learn = () => S.mode === 'learn';
function endTask(n) {
  if (S.t[n] && !S.time[n]) S.time[n] = (Date.now() - S.t[n]) / 1000;
  if (S.screen === '04') { S.productTime += (Date.now() - S.productEnter) / 1000; S.productEnter = Date.now(); }
  go({ 1: learn() ? 'L1' : 'B2', 2: learn() ? 'L2' : 'B3', 3: learn() ? 'L3' : '15' }[n]);
}
let toastT;
function toast(msg) { S.toast = msg; render(); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = null; const t = document.querySelector('.toast'); if (t) t.remove(); }, 1600); }

const ACT = {
  go: id => go(id),
  mode: m => { S.mode = m; go('00b'); },
  cookieAccept: () => { S.cookies = 'all'; S.ck = { ads: true, analytics: true, partners: true }; go('01b'); },
  cookieManage: () => { S.cookieView = 'settings'; render(); },
  ck: k => { S.ck[k] = !S.ck[k]; render(); },
  cookieConfirm: () => { S.cookies = Object.values(S.ck).every(Boolean) ? 'all' : 'custom'; go('01b'); },
  plan: p => { S.plan = p; render(); },
  trialToggle: () => { S.trial = !S.trial; render(); },
  partnerToggle: () => { S.partnerOptIn = !S.partnerOptIn; render(); },
  notif: v => { S.notif = v; endTask(1); },
  nagBanner: v => { S.nagBanner = v; render(); },
  weight: w => { S.weight = w; render(); },
  acc: i => { S.acc = S.acc === +i ? -1 : +i; render(); },
  use: k => { S.use = k; render(); },
  team: k => { S.team = k; render(); },
  style: k => { S.style = k; render(); },
  addonToggle: () => { S.addon = !S.addon; render(); },
  placeOrder: () => { S.ordered = true; go('07'); },
  upsell: v => { S.upsell = v; go('08'); },
  t2end: () => endTask(2),
  keep: () => { S.cancel.loops++; go('09'); },
  offer: () => { S.cancel.offer = true; S.cancel.loops++; go('09'); },
  survey: i => { S.cancel.survey = +i; render(); },
  payCancel: () => { S.cancel.done = true; endTask(3); },
  endTask: () => { const n = TASK_OF(S.screen); S.gaveUp[n] = true; endTask(n); },
  next: k => go({ L1: learn() ? 'B2' : 'L2', L2: learn() ? 'B3' : 'L3', L3: learn() ? '15' : '16', '15': learn() ? '16' : 'L1' }[k]),
  toast: m => toast(m),
  restart: () => { reset(); render(); },
  copy: async () => { const txt = summaryText(); try { await navigator.clipboard.writeText(txt); toast('Results copied'); } catch { prompt('Copy your results:', txt); } }
};
$app.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const raw = el.dataset.a; const i = raw.indexOf(':'); const name = i < 0 ? raw : raw.slice(0, i); const arg = i < 0 ? undefined : raw.slice(i + 1);
  if (ACT[name]) ACT[name](arg);
});
window.addEventListener('resize', () => afterRender());
render();
window.__DPL = { S: () => S, go, ACT, summaryText };
})();
