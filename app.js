{
const SITE = window.SITE, S = SITE.sizes;
const P = Object.fromEntries(SITE.projects.map(p => [p.id, p]));
const D = Object.fromEntries(SITE.doors.map(d => [d.id, d]));
const app = document.getElementById('app');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const arOf = s => { const [a, b] = s.split('/').map(Number); return a / b; };
const ar = n => S[n] ? S[n][0] / S[n][1] : 1.6;
const LIGHT = 'graphic';
const AUDIO = new Set(['spaceodyssey', 'qawali', 'mehendi', 'baraat', 'titleseq', 'digipot', 'bnu']);

const BIO = 'I’m a graphic designer and 3D artist based in Lahore, Pakistan. I work across brand identity, packaging, posters and motion, and bring the same eye for detail to product renders, real-time environments and game art. I’ve worked as a CG Artist at a game studio, a 3D Artist for a jewellery brand and a Teaching Associate, and I graduated in Visual Communication Design with a gold medal.';

/* ---------- small renderers ---------- */
const vtag = (n, extra = '') => `<video muted loop playsinline preload="none" poster="vid/${n}.jpg" data-src="vid/${n}.mp4" ${extra}></video>`;
function tile(it, p) {
  if (it.startsWith('v:')) {
    const [, n, r] = it.split(':');
    return `<a class="t rv" href="#${p.id}" style="--ar:${arOf(r).toFixed(4)}" aria-label="${esc(p.title)}">${vtag(n, 'data-auto')}<span class="lab mono">${esc(p.title)} ↗</span></a>`;
  }
  return `<a class="t rv" href="#${p.id}" style="--ar:${ar(it).toFixed(4)}"><img src="img/${it}.webp" alt="${esc(p.title)}" loading="lazy" decoding="async"><span class="lab mono">${esc(p.title)} ↗</span></a>`;
}
function showcase(p, n = 99) {
  return `<article class="pj">
    <a class="pj-h" href="#${p.id}"><h3>${esc(p.title)}</h3><span class="mono">${esc(p.kind)}</span><span class="go">View project <b>→</b></span></a>
    ${p.hl.slice(0, n).map(r => `<div class="row">${r.map(it => tile(it, p)).join('')}</div>`).join('')}
  </article>`;
}
const media = (m, cls = '') => m.startsWith('v:')
  ? `<video class="${cls}" muted loop playsinline autoplay preload="auto" poster="vid/${m.slice(2)}.jpg" src="vid/${m.slice(2)}.mp4"></video>`
  : `<img class="${cls}" src="img/${m}.webp" alt="">`;

/* ---------- home ---------- */
const S3 = [
  {p: 'graphic', img: 'x-mc-05', t: 'Graphic Design', k: 'Branding · packaging · posters · motion'},
  {p: 'commercial-3d', vids: ['mky-hoops', 'mky-oval', 'mky-chain'], t: 'Commercial 3D', k: 'Product · jewellery · architecture'},
  {p: 'games', img: 'x-lvl-09', t: 'Game Design', k: 'Levels · game art · real-time worlds'},
];
const S6 = [
  {p: 'minimal-chaos', imgs: ['x-mc-05', 'x-mc-06', 'mc-07'], t: 'Minimal Chaos', k: 'Graphic Design', g: 0},
  {p: 'madanjeet', imgs: ['x-msf-03', 'msf-05', 'x-msf-07', 'msf-04'], t: 'Madanjeet Singh Foundation', k: 'Graphic Design', g: 0},
  {p: 'mky', vids: ['mky-hoops', 'mky-oval', 'mky-chain'], t: 'MKY', k: 'Commercial 3D', g: 1},
  {p: 'digipot', vid: 'h-dig', t: 'Digipot', k: 'Commercial 3D', g: 1},
  {p: 'level-design', imgs: ['x-lvl-09', 'lvl-13', 'lvl-11', 'x-lvl-12'], t: 'Open-world level', k: 'Game Design', g: 2},
  {p: 'space-odyssey', imgs: ['h-spo-1', 'h-spo-2', 'h-spo-3', 'h-spo-4'], t: 'Pakistan Space Odyssey', k: 'Game Design', g: 2},
];
const HS = S6;
const TZ = ['mcp-01', 'paf-01', 'gob-02', 'msf-01', 'let-03', 'pst-04', 'det-08', 'ksm-04', 'mcs-02', 'paf-04', 'gob-05', 'mcp-06', 'pst-09', 'let-05', 'det-03'];
const MQ = ['Brand identity', 'Packaging', 'Posters', 'Typography', 'Motion', 'Product renders', 'Jewellery', 'Environments', 'Level design', 'Texturing'];

function chapter(door) {
  return SITE.home[door].map(([id, n]) => showcase(P[id], n)).join('');
}
function home() {
  const slides = HS.map((s, i) => `<a class="sl${s.vids ? ' tri' : ''}${i === 0 ? ' on' : ''}" href="#${s.p}" tabindex="${i === 0 ? 0 : -1}" aria-label="${esc(s.t)}">
      ${s.vids ? s.vids.map(v => `<video muted loop playsinline preload="none" poster="vid/${v}.jpg" data-src="vid/${v}.mp4"></video>`).join('') : s.imgs ? `<div class="xf">${s.imgs.map((m, n) => `<img class="${n === 0 ? 'on' : ''}" src="img/${m}.webp" alt="" ${i === 0 ? '' : 'loading="lazy"'} decoding="async">`).join('')}</div>` : s.vid ? `<video muted loop playsinline preload="none" poster="vid/${s.vid}.jpg" data-src="vid/${s.vid}.mp4"></video>` : `<img src="img/${s.img}.webp" alt="" ${i < 2 ? '' : 'loading="lazy"'}>`}
    </a>`).join('');
  const mq = MQ.map(m => `<span>${m}</span>`).join('');
  const posters = SITE.posters.map(([n, pid]) => `<a href="#${pid}" style="--ar:${ar(n).toFixed(4)}"><img src="img/${n}.webp" alt="${esc(P[pid].title)}" loading="lazy"><span class="lab mono">${esc(P[pid].title)} ↗</span></a>`).join('');
  return {light: false, title: 'Hasaan Saqib — Graphic Designer and 3D Artist', html: `
  <section class="hx" id="hx" aria-label="Featured work">
    ${slides}
    <div class="hx-c">
      <div>
        <h1>Hasaan<br>Saqib</h1>
        <p class="bio">Graphic designer and 3D artist, crafting brands across every format: from identity systems and packaging to product renders and game worlds.</p>
      </div>
      <div class="hx-r">
        <p class="mono" id="hxk"><span id="hxi">01</span> / ${String(HS.length).padStart(2, '0')} · <span id="hxkk">${HS[0].k}</span></p>
        <a class="hx-n" id="hxn" href="#${HS[0].p}">${HS[0].t} <b>↗</b></a>
        <div class="bars grp" id="bars">${S3.map((g, gi) => `<div class="bg"><span class="mono">${g.t}</span><div>${HS.map((s, i) => s.g === gi ? `<button type="button" aria-label="Show ${esc(s.t)}"${i === 0 ? ' class="on"' : ''}><i></i></button>` : '').join('')}</div></div>`).join('')}</div>
      </div>
    </div>
  </section>
  <div class="mq" aria-hidden="true"><div>${mq}${mq}</div></div>

  <section class="lt-s" id="design">
    <header class="ch">
      <p class="k mono"><span>01 — Graphic design &amp; branding</span><span>Identity · Packaging · Posters · Type · Motion</span></p>
      <div class="dw"><span class="dw-o" aria-hidden="true"></span><span class="dw-d" aria-hidden="true"></span><span class="dw-s" aria-hidden="true"></span><h2 class="big fill">Design</h2></div>
      <p class="ln">Design that gives a brand a voice: <em>identity systems</em>, packaging, posters, type and motion.</p>
    </header>
    <div class="cat">${chapter('graphic')}</div>
  </section>
  <section class="hs" id="hs" aria-label="Posters and type">
    <div class="hs-h"><h3>Posters &amp; type</h3><span class="mono">Drag to browse · <a href="#type-and-posters">All posters ↗</a></span></div>
    <div class="hs-v" id="hsv"><div class="hs-t" id="hst">${posters}${posters.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ')}</div></div>
  </section>
  <section class="mo-w dk-s" aria-label="Motion graphics">
    <div class="mo">
      <video muted loop playsinline preload="none" poster="vid/samurai-wide.jpg" data-src="vid/samurai-wide.mp4" data-auto></video>
      <div class="mo-c">
        <p class="mono">Graphic design &amp; branding · Motion</p>
        <h2 class="big cond">Motion<br>Graphics</h2>
        <p class="ln">Animated invitations, title sequences and illustration, brought to life.</p>
      </div>
    </div>
    <div class="cat mo-cat">${P['motion'].hl.map(r => `<div class="row">${r.map(it => tile(it, P['motion'])).join('')}</div>`).join('')}
      <a class="btn" href="#motion" style="margin:18px calc(var(--pad) - var(--g)) 0">Open Motion Graphics <b>→</b></a></div>
  </section>

  <section class="tz" id="tz" aria-label="From graphic design to 3D">
    <div class="tz-s" id="tzs">
      <div class="tz-w" id="tzw">${TZ.map(n => `<div class="tz-i"><img src="img/${n}.webp" alt="" loading="lazy"></div>`).join('')}</div>
      <div class="tz-v" id="tzv">${vtag('loop')}</div>
      <div class="tz-c" id="tzc" aria-hidden="true"><span class="f">2D</span><span class="b">3D</span></div>
      <div class="tz-t" id="tzt"><p class="mono">02 — Commercial 3D</p><h2 class="big cond">Into the<br>third dimension</h2></div>
      <p class="tz-cap mono" id="tzcap"><span>Flat</span><span>Keep scrolling</span></p>
    </div>
  </section>

  <section class="dk-s" id="c3d">
    <header class="ch">
      <p class="k mono"><span>02 — Commercial 3D</span><span>Product · Jewellery · Architecture · Motion</span></p>
      <h2 class="big cond">Commercial 3D</h2>
      <p class="ln">Products, jewellery and spaces, modelled, lit and animated to <em>sell</em>.</p>
    </header>
    <div class="cat">${chapter('commercial-3d')}</div>
  </section>

  <section class="rx" id="rx" aria-label="Into games and real-time">
    <div class="rx-s">
      <div class="rx-i" id="rxi"><video muted loop playsinline preload="none" poster="vid/spaceodyssey.jpg" data-src="vid/spaceodyssey.mp4#t=80" data-auto></video></div>
      <svg class="ret" id="ret" viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="120" cy="120" r="72"/>
        <path d="M120 20v34M120 186v34M20 120h34M186 120h34"/><path d="M62 62l10 10M178 62l-10 10M62 178l10-10M178 178l-10-10" opacity=".6"/>
      </svg>
      <p class="hud tl mono">Pakistan Space Odyssey · Real-time</p>
      <p class="hud tr mono" id="rxc">X 0412 · Y 0098 · Z 0034</p>
      <p class="hud bl mono"><span>Entering orbit</span><span class="bar"><u id="rxb"></u></span><b id="rxp">0%</b></p>
      <div class="rx-t" id="rxt"><p class="mono">03 — Games &amp; real-time</p><h2 class="big cond">Games &amp; Real&#8209;time</h2><p class="ln">Levels, characters and worlds built in Unreal Engine.</p></div>
    </div>
  </section>
  <section class="dk-s" id="gm">
    <div class="cat" style="padding-top:clamp(70px,12vh,140px)">${chapter('games')}</div>
  </section>

  <section class="lt-s ab">
    <div>
      <p class="k mono" style="opacity:.7;margin:0 0 24px">About</p>
      <p class="st">One designer for the <em>whole picture</em>: the logo, the packaging, the product render and the world it lives in.</p>
      <a class="btn" href="#about">More about me <b>→</b></a>
    </div>
    <ul class="facts">
      <li><span>Senior CG Artist</span><span>HitoStudios</span></li>
      <li><span>3D Artist</span><span>MKY</span></li>
      <li><span>Teaching Associate</span><span>BNU</span></li>
      <li><span>B.Des, Visual Communication</span><span>Gold medal</span></li>
    </ul>
  </section>`};
}

/* ---------- section page ---------- */
function door(id) {
  const d = D[id], light = id === LIGHT;
  const ps = SITE.projects.filter(p => p.door === id);
  const others = SITE.doors.filter(o => o.id !== id);
  const cover = {graphic: 'x-mc-05', 'commercial-3d': 'v:mky-hoops', games: 'x-lvl-09'};
  return {light, title: `${d.name} — Hasaan Saqib`, html: `
  <section class="${light ? 'lt-s' : 'dk-s'}">
    <header class="dh">
      <p class="k mono">${ps.length} projects</p>
      <h1 class="big dt ${light ? '' : 'cond'}">${d.name.replace(' & ', '<br>&amp; ')}</h1>
      <p class="ln">${esc(d.line)}</p>
    </header>
    <div class="cat">${ps.map(p => showcase(p)).join('')}</div>
    <div class="doors">${others.map(o => `<a class="door" href="#${o.id}">${media(cover[o.id])}<div><p class="mono">Next section</p><h3>${o.name} →</h3></div></a>`).join('')}</div>
  </section>`};
}

/* ---------- project page ---------- */
function block(b, p) {
  const one = n => `<img src="img/${n}.webp" alt="${esc(p.title)}" loading="lazy" decoding="async">`;
  if (b.t === 'text') return `<div class="b-text"><h2>${esc(b.h)}</h2>${b.p ? `<p>${esc(b.p)}</p>` : ''}</div>`;
  if (b.t === 'img') return `<figure class="b-img" style="margin:0 0 var(--g)">${one(b.s)}${b.cap ? `<figcaption class="mono">${esc(b.cap)}</figcaption>` : ''}</figure>`;
  if (b.t === 'row' || b.t === 'grid') {
    const list = b.s, per = b.t === 'grid' ? (b.cols || 3) : list.length, rows = [];
    for (let i = 0; i < list.length; i += per) rows.push(list.slice(i, i + per));
    return rows.map(r => `<div class="row">${r.map(n => `<div class="t" style="--ar:${ar(n).toFixed(4)}">${one(n)}</div>`).join('')}</div>`).join('');
  }
  const vid = (n, r, loop) => `<div class="t" style="--ar:${r}">${AUDIO.has(n) && !loop
    ? `<video controls playsinline preload="none" poster="vid/${n}.jpg" src="vid/${n}.mp4"></video>`
    : `${vtag(n, 'data-auto')}`}</div>`;
  if (b.t === 'vid') return `<figure style="margin:0 0 var(--g)"><div class="row">${vid(b.s, arOf(b.ar || '16/9').toFixed(4), b.loop)}</div>${b.cap ? `<figcaption class="mono">${esc(b.cap)}</figcaption>` : ''}</figure>`;
  if (b.t === 'vrow') return `<div class="row">${b.s.map(([n, r]) => vid(n, arOf(r).toFixed(4), true)).join('')}</div>`;
  return '';
}
function project(id) {
  const p = P[id], light = p.door === LIGHT;
  const list = SITE.projects.filter(x => x.door === p.door);
  const nx = list[(list.indexOf(p) + 1) % list.length];
  const meta = p.meta.filter(([k]) => k !== 'Year' && k !== 'Dates');
  return {light, title: `${p.title} — Hasaan Saqib`, html: `
  <section class="${light ? 'lt-s' : 'dk-s'}">
    <header class="ph${light ? '' : ' cond'}">${media(p.hero)}
      <div class="ph-c"><a class="mono" href="#${p.door}">← ${esc(D[p.door].name)}</a><h1>${esc(p.title)}</h1></div>
    </header>
    <div class="pi">
      <p class="lede">${esc(p.lede)}</p>
      <dl>${[['Work', p.kind], ...meta].map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
    <div class="blocks">${p.blocks.map(b => block(b, p)).join('')}</div>
    <a class="nx" href="#${nx.id}">${media(nx.hero)}<div><p class="mono">Next project</p><h2>${esc(nx.title)} <b>→</b></h2></div></a>
  </section>`};
}

/* ---------- about ---------- */
function about() {
  const tl = [
    ['Feb – Oct 2025', 'Senior CG Artist, HitoStudios', 'Promoted from Junior to Senior CG Artist in three months. Built game levels, 3D assets and textures.'],
    ['2024 – 2025', 'Teaching Associate, Beaconhouse National University', 'Taught courses in marketing and 3D design.'],
    ['Sep 2023 – Oct 2024', '3D Artist, MKY', 'Modelled and animated jewellery for a Lahore jewellery brand.'],
    ['2022 – 2023', 'Graphic Designer, Medlar Media', 'Social media posts and posters.'],
    ['2018 – 2019', 'Graphic Designer, Infinite Horizons', 'Brand identity for the company.'],
  ];
  const tools = ['Adobe Creative Suite', 'Canva', 'Blender', 'Substance Painter', 'Unreal Engine', 'Unreal Editor for Fortnite'];
  const ai = ['ChatGPT', 'Claude', 'Midjourney', 'Higgsfield', 'Meshy AI'];
  return {light: true, title: 'About — Hasaan Saqib', html: `
  <section class="lt-s">
    <div class="ap"><div class="ap-t"><p class="mono" style="opacity:.7;margin:0">About</p>
      <h1 class="big">Hasaan<br>Saqib</h1>
      <p class="bio">${esc(BIO)}</p></div>
      <figure class="ap-p"><img src="img/me.webp" alt="Portrait of Hasaan Saqib"></figure></div>
    <div class="ag">
      <div><h2>Experience</h2><ul class="tl">${tl.map(([d, t, s]) => `<li><span class="d">${d}</span><div><b>${esc(t)}</b><span class="s">${esc(s)}</span></div></li>`).join('')}</ul></div>
      <div><h2>Education</h2><ul class="tl"><li><span class="d">2020 – 2024</span><div><b>B.Des, Visual Communication Design</b><span class="s">Beaconhouse National University, Lahore. GPA 3.81, gold medal.</span></div></li></ul>
        <h2>Design and 3D tools</h2><ul class="tools">${tools.map(t => `<li>${t}</li>`).join('')}</ul>
        <h2>AI tools</h2><ul class="tools ai">${ai.map(t => `<li>${t}</li>`).join('')}</ul>
        <h2>Working with me</h2><p style="margin:0;font-size:17px;line-height:1.5;color:#5E574F">Open to remote roles and clients worldwide: freelance, agency or in-house, for graphic design, 3D, or both.</p></div>
    </div>
  </section>`};
}

/* ---------- router ---------- */
let cleanups = [];
function route() {
  closeMenu();
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'contact') { document.getElementById('contact').scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); return; }
  if (h === 'app') return;
  cleanups.forEach(f => f()); cleanups = [];
  const v = D[h] ? door(h) : P[h] ? project(h) : h === 'about' ? about() : home();
  app.innerHTML = v.html;
  document.title = v.title;
  document.body.classList.toggle('lt', v.light);
  const cur = P[h] ? P[h].door : h;
  document.querySelectorAll('.nav a,.mtab a[data-r],.mchip a[data-r],.msh a[data-r]').forEach(a => a.dataset.r === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  window.scrollTo(0, 0);
  wire();
}
window.addEventListener('hashchange', route);

/* ---------- behaviours ---------- */
function loadPlay(v) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
function wire() {
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), {rootMargin: '0px 0px -6% 0px'});
  app.querySelectorAll('.rv').forEach(el => reduce ? el.classList.add('in') : rio.observe(el));
  const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? loadPlay(e.target) : e.target.pause()), {threshold: .15, rootMargin: '200px 0px'});
  app.querySelectorAll('video[data-auto], .tz-v video').forEach(v => { vio.observe(v); if (reduce) v.controls = true; });
  cleanups.push(() => { rio.disconnect(); vio.disconnect(); });
  const imgs = [...app.querySelectorAll('.blocks img')];
  imgs.forEach((im, i) => im.addEventListener('click', () => openLb(imgs, i)));
  hero(); scrollFx(); posterTrack();
}

function hero() {
  const hx = document.getElementById('hx');
  if (!hx) return;
  const sl = [...hx.querySelectorAll('.sl')], bars = [...hx.querySelectorAll('#bars button')];
  const DUR = 7000;
  let k = 0, t;
  const vids = s => s.querySelectorAll('video');
  vids(sl[0]).forEach(loadPlay);
  function show(n) {
    if (n === k) return;
    const prev = sl[k];
    sl.forEach(s => s.classList.remove('was'));
    prev.classList.remove('on'); prev.classList.add('was'); prev.tabIndex = -1;
    setTimeout(() => { prev.classList.remove('was'); vids(prev).forEach(v => v.pause()); }, 1200);
    k = n; sl[k].classList.add('on'); sl[k].tabIndex = 0;
    vids(sl[k]).forEach(v => { try { v.currentTime = 0; } catch (e) {} loadPlay(v); });
    bars.forEach((b, i) => { b.className = i < k ? 'done' : i === k ? 'on' : ''; });
    const s = HS[k];
    document.getElementById('hxi').textContent = String(k + 1).padStart(2, '0');
    document.getElementById('hxkk').textContent = s.k;
    const a = document.getElementById('hxn'); a.href = '#' + s.p; a.innerHTML = `${esc(s.t)} <b>↗</b>`;
    // preload the next image
    const nxt = sl[(k + 1) % sl.length].querySelector('img'); if (nxt) nxt.loading = 'eager';
    restart();
  }
  let xt = setInterval(() => { const im = [...sl[k].querySelectorAll('.xf img')]; if (im.length < 2 || reduce) return; const c = im.findIndex(x => x.classList.contains('on')); im[c].classList.remove('on'); im[(c + 1) % im.length].classList.add('on'); }, 2000);
  cleanups.push(() => clearInterval(xt));
  function restart() { clearTimeout(t); if (!reduce) t = setTimeout(() => show((k + 1) % sl.length), DUR); }
  bars.forEach((b, i) => b.addEventListener('click', () => show(i)));
  hx.style.setProperty('--dur', DUR + 'ms');
  restart();
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { restart(); vids(sl[k]).forEach(loadPlay); } else { clearTimeout(t); vids(sl[k]).forEach(v => v.pause()); } });
  io.observe(hx);
  cleanups.push(() => { clearTimeout(t); io.disconnect(); });
}

/* scroll-driven pieces: posters track, 2D→3D, scope reveal */
function scrollFx() {
  const tz = document.getElementById('tz'), rx = document.getElementById('rx');
  if (!tz && !rx) return;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (c1, c2, t) => `rgb(${c1.map((c, i) => Math.round(lerp(c, c2[i], t))).join(',')})`;
  const BONE = [237, 231, 220], VOID = [11, 10, 9];
  // per-tile randoms
  const tiles = tz ? [...tz.querySelectorAll('.tz-i')] : [];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280 * 2 - 1;
  const R = tiles.map(() => ({z: rnd(), rx: rnd(), ry: rnd(), fx: rnd(), fy: rnd(), f: .6 + Math.abs(rnd())}));
  const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  let raf = 0;
  function frame() {
    raf = 0;
    if (tz) {
      const p = reduce ? 1 : prog(tz);
      const e1 = ease(seg(p, .06, .46)), e2 = ease(seg(p, .4, .82)), e3 = ease(seg(p, .5, .92));
      document.getElementById('tzs').style.background = mix(BONE, VOID, seg(p, .18, .5));
      document.getElementById('tzw').style.transform = `translate(-50%,-50%) translateY(${e1 * 12}vh) rotateX(${e1 * 60}deg) rotateZ(${e1 * -8}deg) scale(${1 - e1 * .12})`;
      tiles.forEach((el, i) => {
        const r = R[i];
        el.style.transform = `translate3d(${r.fx * e2 * 70}vw,${r.fy * e2 * 50}vh,${r.z * e1 * 260 + e2 * r.f * 1400}px) rotateX(${r.rx * e1 * 22}deg) rotateY(${r.ry * e1 * 22}deg)`;
        el.style.boxShadow = `0 ${e1 * 40}px ${e1 * 60}px rgba(0,0,0,${e1 * .45})`;
        el.style.opacity = 1 - seg(e2, .55, 1);
      });
      const c = document.getElementById('tzc'), flip = ease(seg(p, .22, .5));
      c.style.transform = `translate(-50%,-50%) translateZ(${Math.sin(flip * Math.PI) * 180}px) rotateY(${flip * 180}deg) rotateX(${Math.sin(flip * Math.PI) * 12}deg) scale(${1 - seg(p, .6, .8) * .4})`;
      c.querySelectorAll('span').forEach(s => s.style.opacity = 1 - seg(p, .66, .8));
      const v = document.getElementById('tzv');
      v.style.transform = `translate(-50%,-50%) scale(${.18 + .82 * e3})`;
      v.style.opacity = seg(p, .48, .6);
      v.style.borderRadius = `${(1 - e3) * 24}px`;
      const tt = document.getElementById('tzt'); tt.style.opacity = seg(p, .86, .96); tt.style.transform = `translateY(${(1 - seg(p, .86, .96)) * 30}px)`;
      const cap = document.getElementById('tzcap'); cap.style.color = p > .34 ? 'var(--bone)' : 'var(--ink)'; cap.style.opacity = 1 - seg(p, .8, .88);
      cap.firstElementChild.textContent = p < .3 ? 'Flat' : p < .55 ? 'Taking shape' : 'Form';
    }
    if (rx) {
      const p = reduce ? 1 : prog(rx), e = ease(seg(p, .1, .74));
      document.getElementById('rxi').style.clipPath = `circle(${72 * (1 + e * 16)}px at 50% 50%)`;
      document.querySelector('#rxi video').style.transform = `scale(${1.35 - .35 * e})`;
      const ret = document.getElementById('ret');
      ret.style.transform = `scale(${1 + e * 16}) rotate(${e * 45}deg)`; ret.style.opacity = 1 - seg(p, .2, .5);
      const pc = Math.round(seg(p, .02, .74) * 100);
      document.getElementById('rxp').textContent = pc + '%';
      document.getElementById('rxb').style.transform = `scaleX(${pc / 100})`;
      document.getElementById('rxc').textContent = `X ${String(412 + Math.round(p * 380)).padStart(4, '0')} · Y ${String(98 + Math.round(p * 61)).padStart(4, '0')} · Z 0034`;
      rx.querySelectorAll('.hud').forEach(h => h.style.opacity = .85 * (1 - seg(p, .78, .88)));
      const t = document.getElementById('rxt'), q = seg(p, .76, .9);
      t.style.opacity = q; t.style.transform = `translateY(${(1 - q) * 40}px)`;
    }
  }
  const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const rs = () => on();
  addEventListener('scroll', on, {passive: true}); addEventListener('resize', rs);
  frame();
  cleanups.push(() => { removeEventListener('scroll', on); removeEventListener('resize', rs); cancelAnimationFrame(raf); });
}


/* posters: drifts on its own; drag (or swipe) to move faster; page scroll is untouched */
function posterTrack() {
  const v = document.getElementById('hsv'), t = document.getElementById('hst');
  if (!v) return;
  let x = 0, vel = 0, drag = false, lastX = 0, lastT = 0, moved = 0, hover = false, raf, prev = performance.now(), seen = true;
  const AUTO = reduce ? 0 : 42; // px per second
  const half = () => t.scrollWidth / 2;
  function tick(now) {
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    if (!drag && seen) {
      x -= (hover ? AUTO * .35 : AUTO) * dt;
      x += vel * dt; vel *= Math.pow(.04, dt);
    }
    const h = half(); if (h > 0) { x %= h; if (x > 0) x -= h; }
    t.style.transform = `translate3d(${x}px,0,0)`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  v.addEventListener('pointerenter', () => hover = true);
  v.addEventListener('pointerleave', () => hover = false);
  v.addEventListener('pointerdown', e => { drag = true; moved = 0; vel = 0; lastX = e.clientX; lastT = performance.now(); v.setPointerCapture(e.pointerId); v.classList.add('drag'); });
  v.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - lastX, now = performance.now();
    x += dx; moved += Math.abs(dx); vel = dx / Math.max(.001, (now - lastT) / 1000) * .9;
    lastX = e.clientX; lastT = now;
  });
  const up = () => { drag = false; v.classList.remove('drag'); };
  v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
  v.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  v.addEventListener('dragstart', e => e.preventDefault());
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }); io.observe(v);
  cleanups.push(() => { cancelAnimationFrame(raf); io.disconnect(); });
}

/* ---------- menu, lightbox, copy ---------- */
const mnu = document.getElementById('mnu'), mb = document.getElementById('menub');
function closeMenu() { mnu.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }
const msh = document.getElementById('msh');
function closeSheet() { msh.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }
document.getElementById('mshx').addEventListener('click', closeSheet);
msh.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setTimeout(closeSheet, 50)));
mb.addEventListener('click', () => { if (document.documentElement.classList.contains('m-b')) { msh.classList.add('open'); mb.setAttribute('aria-expanded', 'true'); document.getElementById('mshx').focus(); return; } mnu.classList.add('open'); mb.setAttribute('aria-expanded', 'true'); document.getElementById('mnux').focus(); });
document.getElementById('mnux').addEventListener('click', closeMenu);
mnu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (a.getAttribute('href') === location.hash) closeMenu(); }));

const lb = document.getElementById('lb'), lbi = document.getElementById('lbi');
let lbList = [], lbK = 0;
function openLb(list, k) { lbList = list; lbK = k; lbi.src = list[k].src; lbi.alt = list[k].alt; lb.hidden = false; document.getElementById('lbx').focus(); }
const step = d => { lbK = (lbK + d + lbList.length) % lbList.length; lbi.src = lbList[lbK].src; };
document.getElementById('lbx').onclick = () => { lb.hidden = true; };
document.getElementById('lbp').onclick = () => step(-1);
document.getElementById('lbn').onclick = () => step(1);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { lb.hidden = true; closeMenu(); }
  if (!lb.hidden && e.key === 'ArrowLeft') step(-1);
  if (!lb.hidden && e.key === 'ArrowRight') step(1);
});
document.getElementById('copy').addEventListener('click', e => {
  const b = e.currentTarget, done = ok => { b.textContent = ok ? 'Copied' : 'hassansaqib1995@gmail.com'; setTimeout(() => { b.textContent = 'Copy email'; }, 2200); };
  navigator.clipboard ? navigator.clipboard.writeText('hassansaqib1995@gmail.com').then(() => done(true), () => done(false)) : done(false);
});

route();
}
