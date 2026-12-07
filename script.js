/* =====================================================
   NEON POYGA — JavaScript (o‘yin mantig‘i, 3D sahna, boshqaruv)
   three.js (r128) index.html da CDN orqali ulanadi
   ===================================================== */

/* ---------- Xato xabari: biror narsa buzilsa ekran pastida chiqadi ---------- */
function showErr(m) { var e = document.getElementById('err'); if (!e) return; e.textContent = 'Xato: ' + m + ' (yopish uchun bosing)'; e.style.display = 'block'; }
addEventListener('error', function (ev) {
  if (ev.target && ev.target !== window) { if (ev.target.tagName === 'SCRIPT') showErr('3D kutubxona yuklanmadi'); return; }   // rasm kabi boshqa resurslar e’tiborga olinmaydi
  showErr(String(ev.message || 'noma’lum xato').slice(0, 160));
}, true);
addEventListener('unhandledrejection', function (ev) { showErr(String(ev.reason).slice(0, 160)); });

/* ---------- Asosiy o‘yin kodi ---------- */
/* =====================================================
   NEON POYGA — O‘zbekiston mashinalari bilan poyga
   ===================================================== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 12 500

// ---------- Mashina rasmlari ----------
const DEF_COL = { spark: 2, pashsha: 10, damas: 5, nexia1: 3, nexia: 7, kapalak: 11, cobalt: 0, nexia3: 4, gentra: 9, chaqmoq: 12, onix: 8, malibu: 6, captiva: 1, shamshir: 8, tulpor: 6, tuxum: 11, shabada: 9, uchoyoq: 2, devqomat: 7, qadimiy: 5, parvoz: 0, qalqon: 3, yukchi: 4 , beetle: 13, mx5: 11, v60: 14, carnival: 5, rav4: 16, hilux: 15, wrangler: 3, mustang: 12, maybach: 6, ferrari: 8 };   // har bir mashinaning o‘z rangi

// ---------- Mashinalar ----------
// speed/hand: 1–10, kind: kuzov turi
const CARS = [
  { id: 'spark', name: 'Kia Picanto', price: 0, speed: 5, hand: 8, kind: 'hatch', w: 40, h: 72 },
  { id: 'pashsha', name: 'Smart Fortwo', price: 800, speed: 4, hand: 9, kind: 'hatch', w: 38, h: 62 },
  { id: 'uchoyoq', name: 'Uchoyoq', price: 1050, speed: 3, hand: 7, kind: 'special', w: 38, h: 66 },
  { id: 'damas', name: 'Toyota HiAce', price: 1500, speed: 3, hand: 5, kind: 'van', w: 43, h: 78 },
  { id: 'beetle', name: 'Volkswagen Beetle', price: 1850, speed: 4, hand: 6, kind: 'hatch', w: 42, h: 70 },
  { id: 'nexia1', name: 'Opel Kadett', price: 2050, speed: 5, hand: 6, kind: 'sedan', w: 43, h: 78 },
  { id: 'tuxum', name: 'Tuxum', price: 2500, speed: 4, hand: 10, kind: 'special', w: 42, h: 64 },
  { id: 'mx5', name: 'Mazda MX-5', price: 3250, speed: 7, hand: 9, kind: 'sport', w: 43, h: 78 },
  { id: 'v60', name: 'Volvo V60', price: 3840, speed: 7, hand: 7, kind: 'sedan', w: 45, h: 88 },
  { id: 'nexia', name: 'Hyundai Accent', price: 4050, speed: 6, hand: 6, kind: 'sedan', w: 44, h: 82 },
  { id: 'carnival', name: 'Kia Carnival', price: 4390, speed: 5, hand: 4, kind: 'van', w: 48, h: 92 },
  { id: 'kapalak', name: 'Volkswagen Golf', price: 4550, speed: 6, hand: 8, kind: 'hatch', w: 42, h: 90 },
  { id: 'yukchi', name: 'Yukchi', price: 5090, speed: 3, hand: 4, kind: 'special', w: 50, h: 112 },
  { id: 'rav4', name: 'Toyota RAV4', price: 5350, speed: 7, hand: 7, kind: 'suv', w: 46, h: 82 },
  { id: 'hilux', name: 'Toyota Hilux', price: 5500, speed: 6, hand: 5, kind: 'pickup', w: 48, h: 94 },
  { id: 'cobalt', name: 'Toyota Corolla', price: 6080, speed: 7, hand: 7, kind: 'sedan', w: 46, h: 84 },
  { id: 'wrangler', name: 'Jeep Wrangler', price: 6550, speed: 6, hand: 6, kind: 'suv', w: 46, h: 76 },
  { id: 'qadimiy', name: 'Qadimiy', price: 7070, speed: 4, hand: 5, kind: 'special', w: 44, h: 88 },
  { id: 'nexia3', name: 'Kia Rio', price: 8080, speed: 6, hand: 7, kind: 'sedan', w: 43, h: 76 },
  { id: 'mustang', name: 'Ford Mustang', price: 9050, speed: 9, hand: 7, kind: 'sport', w: 47, h: 88 },
  { id: 'gentra', name: 'Hyundai Elantra', price: 12500, speed: 7, hand: 7, kind: 'sedan', w: 45, h: 88 },
  { id: 'tulpor', name: 'Tulpor', price: 14600, speed: 6, hand: 6, kind: 'special', w: 50, h: 100 },
  { id: 'maybach', name: 'Mercedes Maybach', price: 15500, speed: 8, hand: 5, kind: 'sedan', w: 47, h: 120 },
  { id: 'chaqmoq', name: 'Ford Focus RS', price: 16500, speed: 8, hand: 9, kind: 'hatch', w: 44, h: 74 },
  { id: 'qalqon', name: 'Qalqon', price: 18800, speed: 5, hand: 6, kind: 'special', w: 50, h: 92 },
  { id: 'ferrari', name: 'Ferrari F8', price: 20550, speed: 10, hand: 9, kind: 'sport', w: 47, h: 86 },
  { id: 'onix', name: 'Mazda 3', price: 22500, speed: 8, hand: 8, kind: 'sedan', w: 47, h: 84 },
  { id: 'shabada', name: 'Shabada', price: 25000, speed: 8, hand: 9, kind: 'special', w: 44, h: 84 },
  { id: 'devqomat', name: 'Devqomat', price: 28500, speed: 6, hand: 5, kind: 'special', w: 54, h: 96 },
  { id: 'malibu', name: 'Toyota Camry', price: 32500, speed: 9, hand: 9, kind: 'sedan', w: 48, h: 96 },
  { id: 'captiva', name: 'Hyundai Santa Fe', price: 38550, speed: 8, hand: 7, kind: 'suv', w: 49, h: 88 },
  { id: 'parvoz', name: 'Parvoz', price: 48800, speed: 10, hand: 8, kind: 'special', w: 46, h: 86 },
  { id: 'shamshir', name: 'Shamshir', price: 60000, speed: 10, hand: 10, kind: 'special', w: 48, h: 94 },
];
const PAL = [['#22e3ff','#0a7f99'],['#ff3d81','#8f1445'],['#ffc933','#9a7410'],['#7cff6b','#2f8f26'],['#9b7bff','#47349a'],['#e8ecff','#7d86a8'],['#3a4157','#171b29'],['#ff8a3d','#9a4a12'],['#ff4d4d','#8f1a1a'],['#3d7bff','#1a3a99'],['#2fd6a8','#0f7a5e'],['#e040fb','#7b1fa2'],['#c6ff3d','#6a9a0f'],['#ffb02e','#9a6a10'],['#8e2a45','#4a1022'],['#d9c9a3','#8a7a55'],['#2d9cdb','#145a85']];
const DIFF = { easy: { ramp: .7, spawn: 1.25 }, mid: { ramp: 1, spawn: 1 }, hard: { ramp: 1.35, spawn: .8 } };

// ---------- Saqlash ----------
const KEY = 'poyga-save-v2';
const DEF = { coins: 0, owned: ['spark'], car: 'spark', colors: {}, best: 0, set: { sound: true, vib: true, glow: true, diff: 'mid', cam: 0, day: false } };
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return { ...DEF, ...s, set: { ...DEF.set, ...s.set } }; } catch (e) {}
  return structuredClone(DEF);
}
const save = load();
let cloudRef = null, pushT = 0, soonT = 0;
const cloudState = { late: false };
function pushCloud() { if (cloudRef) cloudRef.set({ json: JSON.stringify(save), t: save.t }).catch(() => {}); }
const store = () => {                                    // hisobni saqlash: brauzerda va bulutda
  save.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {}
  if (cloudRef) { clearTimeout(pushT); pushT = setTimeout(pushCloud, 200); }
};
const storeSoon = () => { clearTimeout(soonT); soonT = setTimeout(store, 700); };
const owned = (id) => save.owned.includes(id);
const carById = (id) => CARS.find((c) => c.id === id);
const colorOf = (id) => PAL[save.colors[id] ?? DEF_COL[id] ?? CARS.findIndex((c) => c.id === id) % PAL.length];
// ro‘yxatdan olib tashlangan mashinalarni saqlangan ma’lumotdan tozalash
save.owned = save.owned.filter(carById); if (!save.owned.includes('spark')) save.owned.push('spark');
if (!owned(save.car)) save.car = 'spark';
if (!save.so) { save.coins = Math.round(save.coins * 5); save.so = 1; store(); }   // eski hisobni yangi qiymatga o‘tkazish
function adoptSave(c) {                                  // bulutdagi saqlangan hisobni qabul qilish
  for (const k of Object.keys(DEF)) if (k in c) save[k] = c[k];
  save.set = { ...DEF.set, ...c.set }; save.so = c.so; save.t = c.t;
  save.owned = save.owned.filter(carById); if (!save.owned.includes('spark')) save.owned.push('spark');
  if (!owned(save.car)) save.car = 'spark';
}
async function initCloud() {
  try {
    if (!window.claude || !claude.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/save'), snap = await ref.get();
    if (cloudState.late) return;                         // kutish vaqti o‘tib ketgan bo‘lsa, hisobni almashtirmaymiz
    let cloudT = -1;
    if (snap.exists) {
      const c = JSON.parse(snap.data().json || 'null');
      if (c) { cloudT = c.t || 0; if (cloudT >= (save.t || 0)) { adoptSave(c); try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} } }
    }
    cloudRef = ref;
    if (cloudT < (save.t || 0)) pushCloud();             // mahalliy hisob yangiroq bo‘lsa yoki bulutda hali yo‘q bo‘lsa
  } catch (e) {}
}
const cloudInit = Promise.race([initCloud(), new Promise((r) => setTimeout(() => { cloudState.late = true; r(); }, 4000))]);

// ---------- Ovoz va titrash ----------
let ac;
function beep(f, d, type = 'sine', v = .07) {
  if (!save.set.sound) return;
  try {
    ac = ac || new AudioContext();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(t + d);
  } catch (e) {}
}
const buzz = (ms) => { if (save.set.vib && navigator.vibrate) navigator.vibrate(ms); };

// ---------- Chizish yordamchilari ----------
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

function drawCar(g, x, y, col, car, glow, sc = 1) {
  const [c1, c2] = col, { w, h, kind } = car;
  g.save(); g.translate(x, y); g.scale(sc, sc);
  g.shadowColor = c1; g.shadowBlur = glow ? 22 : 0;
  const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  gr.addColorStop(0, c2); gr.addColorStop(.5, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; rr(g, -w / 2, -h / 2, w, h, kind === 'van' ? 9 : 13); g.fill();
  g.shadowBlur = 0;
  g.fillStyle = 'rgba(8,12,24,.88)';                                   // oynalar
  const wy = kind === 'van' ? 7 : kind === 'suv' ? 14 : 17;
  rr(g, -w / 2 + 6, -h / 2 + wy, w - 12, kind === 'van' ? 22 : 17, 5); g.fill();
  rr(g, -w / 2 + 7, h / 2 - (kind === 'hatch' ? 24 : 28), w - 14, kind === 'van' ? 9 : 12, 4); g.fill();
  if (kind === 'suv') { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 + 9, -6, 3, 24); g.fillRect(w / 2 - 12, -6, 3, 24); }
  g.fillStyle = '#fff6c2';                                              // old faralar
  rr(g, -w / 2 + 4, -h / 2 + 3, 10, 5, 2); g.fill(); rr(g, w / 2 - 14, -h / 2 + 3, 10, 5, 2); g.fill();
  g.fillStyle = '#ff2d55';                                              // orqa chiroqlar
  rr(g, -w / 2 + 4, h / 2 - 8, 10, 4, 2); g.fill(); rr(g, w / 2 - 14, h / 2 - 8, 10, 4, 2); g.fill();
  g.restore();
}

// ---------- 3D dunyo (three.js) ----------
const LW = 3, K = 1 / 12;                       // polosa kengligi, tezlik masshtabi
const cvs = $('#game'), stage = $('#stage');
const renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090b14);
scene.fog = new THREE.Fog(0x090b14, 45, 150);
const cam = new THREE.PerspectiveCamera(62, 9 / 16, .1, 220);
const hemi = new THREE.HemisphereLight(0x9fb4ff, 0x20243a, .95); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, .9); sun.position.set(4, 10, 6); scene.add(sun);
const pls = [];
[[0x22e3ff, -5], [0xff3d81, 5]].forEach(([c, x]) => { const l = new THREE.PointLight(c, 1.3, 30); l.position.set(x, 3, 3); scene.add(l); pls.push(l); });

const wideNow = () => stage.clientWidth / stage.clientHeight > 1.15;
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  const cap = 1.5 + Math.max(0, Math.min(.5, (h - 1100) / 1000));             // 2K/4K ekranlarda interfeys kattaroq bo‘ladi
  const k = Math.max(.85, Math.min(cap, Math.min(w, h * .75) / 400));            // interfeys masshtabi: telefon, planshet, kompyuter
  document.documentElement.style.setProperty('--ui', k.toFixed(3));
  if (!$('#garage').classList.contains('hidden')) roomShift = wideNow() ? -3.4 : 0;
}
addEventListener('resize', resize);

// ---- Umumiy shakllar va materiallar (qayta ishlatiladi) ----
const BOX = new THREE.BoxGeometry(1, 1, 1);
const WHEEL = new THREE.CylinderGeometry(.38, .38, .3, 16).rotateZ(Math.PI / 2);
const COIN = new THREE.CylinderGeometry(.55, .55, .14, 20).rotateX(Math.PI / 2);
const cache = {};
const mat = (hex, o = {}) => (cache[hex + JSON.stringify(o)] ||= new THREE.MeshStandardMaterial({ color: hex, metalness: .4, roughness: .4, ...o }));
const basic = (hex) => (cache['b' + hex] ||= new THREE.MeshBasicMaterial({ color: hex }));
const box = (parent, m, sx, sy, sz, x, y, z) => {
  const o = new THREE.Mesh(BOX, m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); parent.add(o); return o;
};
function coinMats(val, hex, emi) {                      // raqam yozilgan tanga
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d');
  g.fillStyle = '#' + hex.toString(16).padStart(6, '0'); g.fillRect(0, 0, 64, 64);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 5; g.beginPath(); g.arc(32, 32, 27, 0, 6.283); g.stroke();
  g.fillStyle = '#2a1a05'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(val, 32, 34);
  const side = new THREE.MeshStandardMaterial({ color: hex, emissive: emi, metalness: .8, roughness: .3 });
  const face = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(cv), emissive: emi, emissiveIntensity: .6, metalness: .5, roughness: .4 });
  return [side, face, face];
}
const COINS = { 10: coinMats(10, 0xcd7f32, 0x6b3a10), 20: coinMats(20, 0xd9dee8, 0x555b6a), 50: coinMats(50, 0xffc933, 0xaa7a00), 100: coinMats(100, 0x22e3ff, 0x0a6f88) };
const COIN_SC = { 10: .85, 20: .95, 50: 1.05, 100: 1.3 };
const pickVal = () => { const r = Math.random(); return r < .5 ? 10 : r < .78 ? 20 : r < .93 ? 50 : 100; };
const coinMat = new THREE.MeshStandardMaterial({ color: 0xffc933, emissive: 0xaa7a00, metalness: .8, roughness: .25 });

// ---- 3D mashina: yon profilidan hajmli kuzov (oldi tomoni -z) ----
const PROF = {   // [x (uzunlikka nisbatan, old = +), y (birlik)]; o = qo‘shimcha detallar
  spark:   { body: [[.5,.35],[.5,.72],[.4,.86],[.2,.9],[-.45,.92],[-.5,.8],[-.5,.35]], cab: [[.22,.9],[.06,1.58],[-.44,1.58],[-.5,.92]], r: .34, o: { rails: 1, hw: .44, hh: .2, gw: .5 } },
  pashsha: { body: [[.5,.35],[.5,.7],[.4,.84],[.22,.9],[-.46,.92],[-.5,.8],[-.5,.35]], cab: [[.26,.9],[.1,1.56],[-.44,1.56],[-.5,.92]], r: .31, o: { roof: 0xeef2ff, hw: .5, hh: .26, gw: .4, gc: .3, cw: .9 } },
  kapalak: { body: [[.5,.35],[.5,.7],[.42,.84],[.18,.9],[-.44,.92],[-.5,.84],[-.5,.35]], cab: [[.2,.9],[.06,1.46],[-.5,1.46],[-.5,.92]], r: .39, o: { skirt: 1, rails: 1, hw: .4, hh: .15, gw: .66, gc: .6 } },   // kombi: uzun tekis tom
  chaqmoq: { body: [[.5,.35],[.5,.64],[.42,.78],[.14,.86],[-.44,.9],[-.5,.8],[-.5,.35]], cab: [[.14,.86],[-.04,1.28],[-.4,1.3],[-.5,.9]], r: .42, o: { spoiler: 1, scoop: 1, skirt: 1, fog: 1, fin: 1, hw: .5, hh: .09, gw: .8, gc: .2 } },
  damas:   { body: [[.5,.35],[.5,.85],[.46,.95],[-.5,.98],[-.5,.35]], cab: [[.46,.95],[.42,1.75],[-.5,1.75],[-.5,.98]], r: .34, o: { door: 1, hw: .3, hh: .2, gw: .7 } },
  nexia1:  { body: [[.5,.35],[.5,.78],[.44,.9],[.28,.94],[-.4,.97],[-.5,.92],[-.5,.35]], cab: [[.22,.94],[.1,1.5],[-.28,1.5],[-.38,.97]], r: .35, o: { mould: 1, hw: .5, hh: .12, gw: .5, gc: .3, cw: .84 } },
  nexia:   { body: [[.5,.35],[.5,.68],[.4,.84],[.12,.92],[-.36,.95],[-.5,.86],[-.5,.35]], cab: [[.1,.92],[-.04,1.4],[-.3,1.4],[-.42,.95]], r: .37, o: { mould: 1, fog: 1, hw: .34, hh: .2, gw: .7, gc: .7 } },
  cobalt:  { body: [[.5,.35],[.5,.78],[.42,.92],[.2,.98],[-.38,1],[-.5,.9],[-.5,.35]], cab: [[.18,.98],[.06,1.56],[-.3,1.56],[-.4,1]], r: .38, o: { fog: 1, hw: .4, hh: .2, gw: .6, gc: .62, cw: .9 } },
  nexia3:  { body: [[.5,.35],[.5,.72],[.4,.88],[.2,.94],[-.3,1],[-.5,.96],[-.5,.35]], cab: [[.2,.94],[.02,1.48],[-.34,1.48],[-.46,1]], r: .37, o: { roof: 0x14161c, hw: .32, hh: .22, gw: .46, gc: .4 } },
  gentra:  { body: [[.5,.35],[.5,.68],[.4,.82],[.1,.9],[-.3,.94],[-.5,.8],[-.5,.35]], cab: [[.1,.9],[-.08,1.38],[-.38,1.3],[-.5,.84]], r: .39, o: { spoiler: 1, skirt: 1, hw: .5, hh: .12, gw: .56, gc: .56 } },
  onix:    { body: [[.5,.35],[.5,.62],[.42,.78],[.12,.88],[-.36,.9],[-.5,.8],[-.5,.35]], cab: [[.1,.88],[-.1,1.24],[-.3,1.22],[-.5,.84]], r: .42, o: { roof: 0x14161c, spoiler: 1, scoop: 1, skirt: 1, hw: .52, hh: .09, gw: .8, gc: .2 } },   // fastbek: orqasi qiyalangan
  malibu:  { body: [[.5,.35],[.5,.64],[.42,.78],[.06,.9],[-.38,.92],[-.5,.84],[-.5,.35]], cab: [[.04,.9],[-.16,1.3],[-.4,1.3],[-.5,.88]], r: .43, o: { chromeLine: 1, fin: 1, hw: .54, hh: .1, gw: .84, gc: .84, tw: .6 } },
  captiva: { body: [[.5,.5],[.5,1],[.42,1.14],[.2,1.18],[-.46,1.2],[-.5,1.05],[-.5,.5]], cab: [[.2,1.18],[.04,1.78],[-.5,1.78],[-.5,1.2]], r: .5, o: { rails: 1, clad: 1, hw: .44, hh: .16, gw: .7 } },
  beetle:   { body: [[.5,.4],[.5,.62],[.38,.8],[.15,.9],[-.1,.92],[-.4,.8],[-.5,.55],[-.5,.4]], cab: [[.12,.9],[.02,1.46],[-.2,1.46],[-.36,.86]], r: .36, o: { hw: .5, hh: .3, gw: .3, gc: .2, cw: .9 } },
  mx5:      { body: [[.5,.35],[.5,.64],[.38,.78],[.1,.84],[-.4,.86],[-.5,.76],[-.5,.35]], cab: [[.14,.84],[.06,1.08],[.02,1.08],[0,.84]], r: .38, o: { roll: 1, skirt: 1, hw: .44, hh: .12, gw: .7, gc: .4 } },
  v60:      { body: [[.5,.35],[.5,.7],[.4,.84],[.15,.92],[-.5,.96],[-.5,.35]], cab: [[.14,.92],[0,1.4],[-.46,1.42],[-.5,.96]], r: .39, o: { rails: 1, skirt: 1, fin: 1, hw: .5, hh: .12, gw: .56, gc: .5 } },
  carnival: { body: [[.5,.35],[.5,.82],[.42,.96],[.25,1],[-.48,1.02],[-.5,.92],[-.5,.35]], cab: [[.3,1],[.2,1.82],[-.46,1.82],[-.5,1.02]], r: .38, o: { door: 1, rails: 1, hw: .46, hh: .15, gw: .66, gc: .6 } },
  rav4:     { body: [[.5,.5],[.5,.92],[.4,1.04],[.2,1.08],[-.48,1.1],[-.5,.98],[-.5,.5]], cab: [[.18,1.08],[.04,1.64],[-.46,1.64],[-.5,1.1]], r: .46, o: { rails: 1, spare: 1, clad: 1, hw: .4, hh: .15, gw: .66, gc: .5 } },
  hilux:    { body: [[.5,.5],[.5,.95],[.4,1.05],[.14,1.08],[.1,1.08],[.1,.92],[-.5,.92],[-.5,.5]], cab: [[.3,1.08],[.18,1.66],[-.04,1.66],[-.08,1.08]], r: .42, o: { bed: 1, fog: 1, hw: .4, hh: .17, gw: .7, gc: .6 } },
  wrangler: { body: [[.5,.5],[.5,.96],[.46,1.04],[-.5,1.06],[-.5,.5]], cab: [[.18,1.04],[.14,1.78],[-.5,1.78],[-.5,1.06]], r: .5, o: { spare: 1, rails: 1, clad: 1, hw: .3, hh: .3, gw: .6, gc: .5 } },
  mustang:  { body: [[.5,.35],[.5,.66],[.36,.8],[0,.86],[-.42,.9],[-.5,.78],[-.5,.35]], cab: [[-.02,.86],[-.2,1.22],[-.4,1.2],[-.5,.9]], r: .42, o: { stripes: 1, scoop: 1, skirt: 1, fog: 1, hw: .46, hh: .1, gw: .8, gc: .8 } },
  maybach:  { body: [[.5,.35],[.5,.7],[.44,.84],[.3,.9],[-.45,.92],[-.5,.84],[-.5,.35]], cab: [[.22,.9],[.12,1.36],[-.4,1.36],[-.46,.93]], r: .4, o: { chromeLine: 1, mould: 1, hw: .5, hh: .1, gw: .8, gc: .8, tw: .5 } },
  ferrari:  { body: [[.5,.35],[.5,.55],[.3,.66],[-.1,.74],[-.46,.78],[-.5,.7],[-.5,.35]], cab: [[.05,.74],[-.12,1.05],[-.34,1.05],[-.46,.8]], r: .4, o: { spoiler: 1, skirt: 1, scoop: 1, hw: .5, hh: .08, gw: .6, gc: .2 } },
  shamshir: { body: [[.5,.3],[.5,.46],[.2,.56],[-.15,.7],[-.42,.74],[-.5,.62],[-.5,.3]], cab: [[.1,.58],[-.05,.98],[-.3,.96],[-.38,.72]], r: .36, o: { spoiler: 1, scoop: 1, skirt: 1, hw: .6, hh: .08, gw: .9, gc: .1, cw: .8 } },
  tulpor:   { body: [[.5,.4],[.5,.9],[.42,1.02],[.22,1.06],[.02,1.06],[-.02,.78],[-.5,.78],[-.5,.4]], cab: [[.2,1.06],[.1,1.7],[-.08,1.7],[-.12,1.06]], r: .5, o: { clad: 1, rails: 1, bed: { from: -.02, to: -.5, wall: .42, y: .78 }, hw: .46, hh: .16, gw: .7, gc: .6 } },
  tuxum:    { body: [[.45,.4],[.5,.6],[.42,.85],[.2,.98],[-.1,1.02],[-.38,.92],[-.5,.65],[-.46,.42]], cab: [[.3,.9],[.14,1.62],[-.18,1.66],[-.4,.95]], r: .32, o: { roof: 0xf4f6ff, hw: .5, hh: .3, gw: .3, gc: .2, cw: .92 } },
  shabada:  { body: [[.5,.34],[.5,.58],[.3,.74],[-.1,.78],[-.46,.74],[-.5,.6],[-.5,.34]], cab: [[.14,.78],[.06,1.04],[0,1.04],[-.06,.78]], r: .36, o: { roll: 1, open: 1, skirt: 1, hw: .5, hh: .1, gw: .8, gc: .3 } },
  uchoyoq:  { body: [[.5,.45],[.44,.82],[.2,1],[-.3,1],[-.5,.8],[-.5,.45]], cab: [[.22,1],[.14,1.52],[-.3,1.52],[-.42,1]], r: .34, o: { roof: 0x14161c, wh: [[0,-.36,1],[-1,.34,1],[1,.34,1]], hw: .34, hh: .3, gw: .3, gc: .2 } },
  devqomat: { body: [[.5,1],[.5,1.35],[.38,1.5],[-.1,1.55],[-.5,1.5],[-.5,1]], cab: [[.2,1.5],[.12,2.1],[-.3,2.1],[-.4,1.52]], r: 1, o: { under: 1.0, axles: 1, ww: .6, wout: .35, rails: 1, hw: .5, hh: .2, gw: .8, gc: .6 } },
  qadimiy:  { body: [[.5,.5],[.5,.95],[.3,1.05],[.05,1.08],[-.3,1],[-.5,.85],[-.5,.5]], cab: [[.05,1.08],[0,1.65],[-.3,1.65],[-.36,1]], r: .42, o: { fenders: 1, upgrille: 1, bigHL: 1, ww: .2, hw: .01, hh: .01 } },
  parvoz:   { body: [[.5,.5],[.4,.62],[.1,.78],[-.3,.78],[-.5,.62],[-.5,.5]], cab: [[.25,.78],[.05,1.25],[-.2,1.25],[-.38,.8]], r: .4, o: { noWheels: 1, hover: 1, under: .45, hw: .6, hh: .08, gw: .5, gc: .2, cw: .86 } },
  qalqon:   { body: [[.5,.5],[.5,1.1],[.4,1.25],[-.5,1.28],[-.5,.5]], cab: [[.3,1.28],[.24,1.8],[-.45,1.8],[-.5,1.3]], r: .55, o: { clad: 1, rails: 1, bar: 1, spare: 1, under: .6, hw: .5, hh: .18, gw: .8, gc: .7 } },
  yukchi:   { body: [[.5,.5],[.5,1.02],[.44,1.1],[.18,1.1],[.18,.72],[-.5,.72],[-.5,.5]], cab: [[.44,1.1],[.38,1.62],[.2,1.62],[.18,1.1]], r: .5, o: { box: { from: .12, to: -.5, h: 1.7, y: .72 }, wh: [[-1,-.32,1],[1,-.32,1],[-1,.18,1],[1,.18,1],[-1,.34,1],[1,.34,1]], under: .5, hw: .5, hh: .2, gw: .8, gc: .6 } },
};
const TIRE = new THREE.CylinderGeometry(1, 1, 1, 24).rotateZ(Math.PI / 2);
const HOVER = new THREE.TorusGeometry(.42, .09, 8, 20).rotateX(Math.PI / 2);
const geoCache = {};
function carGeo(c) {
  if (geoCache[c.id]) return geoCache[c.id];
  const w = c.w / 24, L = c.h / 20, P = PROF[c.id];
  const mk = (pts, depth) => {
    const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * L, y)));
    const d = depth - .16, g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2 });
    g.translate(0, 0, -d / 2); g.rotateY(Math.PI / 2); return g;
  };
  return (geoCache[c.id] = { body: mk(P.body, w), cab: mk(P.cab, w * ((P.o && P.o.cw) || .86)) });
}
function buildCar(c, col) {
  const g = new THREE.Group(), w = c.w / 24, L = c.h / 20, P = PROF[c.id], gm = carGeo(c);
  const paint = mat(col[0], { emissive: col[0], emissiveIntensity: .1, metalness: .35, roughness: .3 });
  const glass = mat(0x0b1426, { metalness: .8, roughness: .1 }), dark = mat(0x0c0e14, { metalness: .2, roughness: .6 }), chrome = mat(0xc9d2e6, { metalness: .9, roughness: .2 });
  g.add(new THREE.Mesh(gm.body, paint));
  const o = P.o || {};
  g.add(new THREE.Mesh(gm.cab, [glass, o.roof ? mat(o.roof) : paint]));
  const part = (m, sx, sy, sz, x, y, z) => box(g, m, sx, sy, sz, x, y, z);
  const B = P.body, fy = (B[0][1] + B[1][1]) / 2, ry = (B[B.length - 1][1] + B[B.length - 2][1]) / 2, zf = -(L / 2 + .1), zr = L / 2 + .1;
  part(dark, w * .96, .22, L * .98, 0, o.under ?? .27, 0);                                    // pastki qism
  part(dark, w * (o.gw ?? .62), .16, .06, 0, fy - .02, zf);                         // radiator panjarasi
  part(chrome, w * (o.gc ?? .5), .035, .05, 0, fy + .08, zf - .01);                          // xrom chiziq
  part(basic(0xe8ecf8), .5, .13, .03, 0, fy - .16, zf - .01);                      // old raqam
  part(basic(0xe8ecf8), .5, .13, .03, 0, ry - .04, zr + .01);                      // orqa raqam
  for (const s of [-1, 1]) {
    part(basic(0xfff2b0), o.hw ?? .38, o.hh ?? .15, .06, s * w * .36, fy + .1, zf);                // old faralar
    part(basic(0xff2d55), o.tw ?? .4, .14, .06, s * w * .36, ry + .08, zr);                // orqa chiroqlar
    part(paint, .12, .1, .2, s * (w * .43 + .1), P.cab[0][1] + .1, -P.cab[0][0] * L + .1); // ko‘zgular
  }
  const xs = P.cab.map((q) => q[0]), top = Math.max(...P.cab.map((q) => q[1])), cz = -((Math.max(...xs) + Math.min(...xs)) / 2) * L, cl = (Math.max(...xs) - Math.min(...xs)) * L * .8, deck = B[B.length - 3][1];
  for (const s of [-1, 1]) {
    if (o.rails) part(mat(0x2b3140), .05, .06, cl, s * w * .3, top + .1, cz);          // tom relslari
    if (o.mould) part(dark, .02, .05, L * .62, s * (w / 2 + .02), .68, 0);             // yon moldingi
    if (o.door) part(dark, .02, .55, .04, s * (w / 2 + .02), .98, L * .08);            // surma eshik chizig‘i
    if (o.clad) part(dark, .02, .16, L * .9, s * (w / 2 + .02), .56, 0);               // plastik himoya
    if (o.spoiler) part(dark, .06, .14, .06, s * w * .3, deck + .07, L / 2 - .22);     // spoyler oyoqlari
    if (o.skirt) part(dark, .05, .1, L * .6, s * (w / 2 + .01), .4, 0);                // yon yubkasi
    if (o.chromeLine) part(chrome, .02, .03, L * .72, s * (w / 2 + .03), .78, 0);       // xrom chiziq
    if (o.fog) part(basic(0xffe9a0), .14, .1, .05, s * w * .3, fy - .2, zf);            // tuman faralari
  }
  const hoodY = (B[2][1] + B[3][1]) / 2;
  if (o.stripes) for (const s of [-1, 1]) {                                                      // kapot va bagaj bo‘ylab poyga chiziqlari
    part(basic(0xf4f6ff), .16, .02, L * .34, s * .16, hoodY + .1, -L * .3);
    part(basic(0xf4f6ff), .16, .02, L * .22, s * .16, deck + .1, L * .38);
  }
  if (o.bed) {                                                                                   // pikap yuk kuzovi
    part(paint, w * .96, .2, L * .18, 0, 1.0, -L * .01);
    for (const s of [-1, 1]) part(paint, .1, .3, L * .58, s * (w / 2 - .05), 1.07, L * .21);
    part(paint, w * .96, .3, .1, 0, 1.07, L / 2 - .05);
  }
  if (o.spare) { const sp = new THREE.Mesh(TIRE, dark); sp.rotation.y = Math.PI / 2; sp.scale.set(.26, P.r * .9, P.r * .9); sp.position.set(0, B[B.length - 2][1] - .1, L / 2 + .2); g.add(sp); }   // orqadagi zaxira g‘ildirak
  if (o.roll) { for (const s of [-1, 1]) part(chrome, .06, .4, .06, s * w * .3, deck + .2, L * .1); part(chrome, w * .62, .06, .06, 0, deck + .4, L * .1); }   // ochiq kuzov xavfsizlik yoyi
  if (o.scoop) part(dark, w * .3, .05, L * .18, 0, (B[2][1] + B[3][1]) / 2 + .1, -L * .22);   // kapot havo olgichi
  if (o.fin) part(dark, .05, .12, .22, 0, top + .1, L * .12);                           // antenna
  if (o.spoiler) part(paint, w * .86, .06, .3, 0, deck + .15, L / 2 - .22);            // spoyler
  // g‘ildiraklar: oddiy 4 ta, yoki modelga xos (3 ta, 6 ta, g‘ildiraksiz)
  const wheels = o.noWheels ? [] : (o.wh || [[-1, -.31, 1], [1, -.31, 1], [-1, .31, 1], [1, .31, 1]]);
  for (const [sx, zz, rm] of wheels) {
    const rr = P.r * rm, t = new THREE.Mesh(TIRE, mat(0x101216, { metalness: .1, roughness: .9 })), ww = o.ww ?? .3;
    t.scale.set(ww, rr, rr); t.position.set(sx * (w / 2 - .02 + (o.wout || 0)), rr, zz * L); g.add(t);
    const r2 = new THREE.Mesh(TIRE, chrome); r2.scale.set(ww + .02, rr * .62, rr * .62); r2.position.copy(t.position); g.add(r2);
    if (o.fenders && sx) part(paint, .4, .12, rr * 2.6, sx * (w / 2 + .05), rr * 2 + .06, zz * L);                   // qadimiy: qanotlar
  }
  if (o.axles) for (const zz of [-.31, .31]) part(dark, w * 1.1, .22, .22, 0, P.r, zz * L);                       // o‘qlar (yirik g‘ildirakli)
  if (o.bed) { const bd = o.bed, len = (bd.from - bd.to) * L, bz = -((bd.from + bd.to) / 2) * L;                  // pikap kuzovi
    for (const s2 of [-1, 1]) part(paint, .1, bd.wall, len, s2 * (w / 2 - .05), bd.y + bd.wall / 2, bz);
    part(paint, w * .96, bd.wall, .1, 0, bd.y + bd.wall / 2, -bd.from * L); part(paint, w * .96, bd.wall, .1, 0, bd.y + bd.wall / 2, L / 2 - .05);
    part(dark, w * .8, .03, len * .95, 0, bd.y + .02, bz); }
  if (o.box) { const bx = o.box, len = (bx.from - bx.to) * L, bz = -((bx.from + bx.to) / 2) * L;                  // yuk bo‘limi
    part(mat(0xdfe5f2, { metalness: .1, roughness: .7 }), w * .98, bx.h, len, 0, bx.y + bx.h / 2, bz);
    part(paint, w * .99 + .02, .32, len + .02, 0, bx.y + bx.h * .35, bz); }
  if (o.roll) { for (const s2 of [-1, 1]) { part(dark, .08, .55, .08, s2 * w * .3, deck + .28, .1 * L); part(dark, w * .28, .3, .55, s2 * w * .22, deck + .12, .02 * L); }   // ochiq mashina: o‘rindiqlar va xavfsizlik yoyi
    part(dark, w * .62, .08, .08, 0, deck + .55, .1 * L); }
  if (o.upgrille) part(chrome, w * .45, .62, .07, 0, fy + .1, zf - .02);                                         // qadimiy: tik radiator
  if (o.bigHL) for (const s2 of [-1, 1]) mesh(g, BALL, basic(0xfff2b0), .2, .2, .2, s2 * (w / 2 + .12), B[1][1] + .16, zf + .12);
  if (o.bar) { part(dark, w * .92, .2, .12, 0, fy - .05, zf - .08); for (const s2 of [-1, 1]) part(dark, .1, .5, .1, s2 * w * .38, fy + .1, zf - .08); }   // qalqon: oldi himoya
  if (o.spare) { const sp = new THREE.Mesh(TIRE, mat(0x101216, { metalness: .1, roughness: .9 })); sp.rotation.y = Math.PI / 2; sp.scale.set(.3, .5, .5); sp.position.set(0, 1.3, L / 2 + .22); g.add(sp); }
  if (o.hover) for (const [hx, hz] of [[-.8, -.32], [.8, -.32], [-.8, .32], [.8, .32]]) { const hr = new THREE.Mesh(HOVER, basic(0xffffff)); hr.position.set(hx * w / 2, .36, hz * L); g.add(hr); }   // parvoz: uchuvchi halqalar
  part(new THREE.MeshBasicMaterial({ color: col[0], transparent: true, opacity: .3 }), w * 1.35, .02, L * 1.2, 0, .03, 0); // neon yorug‘lik
  return g;
}

// ---- Yo‘l, neon chekkalar, binolar ----
const road = new THREE.Group(); scene.add(road);
box(road, mat(0x1a1e2e, { metalness: .2, roughness: .8 }), LW * 4, .1, 240, 0, -.05, -100);
const edges = new THREE.Group(); road.add(edges); const edgeSegs = [];
for (const sd of [-1, 1]) for (let i = -2; i <= 40; i++) edgeSegs.push(box(edges, basic(sd < 0 ? 0x22e3ff : 0xff3d81), .18, .35, 6.05, sd * (LW * 2 + .1), .1, -i * 6));
const groundMat = new THREE.MeshStandardMaterial({ color: 0x0d2417, metalness: .1, roughness: 1 });
box(road, groundMat, 90, .1, 240, 0, -.2, -100);
const dashes = new THREE.Group(); road.add(dashes);
[-.14, .14].forEach((x) => box(road, basic(0xffc933), .1, .02, 240, x, .01, -100));      // o‘rtadagi ikki qatorli sariq chiziq
[-LW, LW].forEach((lx) => { for (let i = 0; i < 20; i++) box(dashes, basic(0x8890aa), .12, .02, 3, lx, .01, -i * 12); });
const props = [];

// ---- 3D manzara: uylar, daraxtlar, butalar, reklama taxtalari, oy va yulduzlar ----
const CONE4 = new THREE.ConeGeometry(.7071, 1, 4).rotateY(Math.PI / 4), CONE8 = new THREE.ConeGeometry(1, 1, 8);
const TRUNK = new THREE.CylinderGeometry(.18, .26, 1, 8), BALL = new THREE.SphereGeometry(1, 10, 8);
const mesh = (parent, geo, m, sx, sy, sz, x, y, z) => { const o = new THREE.Mesh(geo, m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); parent.add(o); return o; };
const WARM = basic(0xffd27a), WIN_OFF = basic(0x1b2438);
function makeHouse(s) {
  const g = new THREE.Group(), w = rand(4, 6.5), d = rand(4, 6.5), h = rand(3, 6), rh = rand(1.4, 2.4), fx = -s * (w / 2 + .03);
  box(g, mat(pick([0x2e3652, 0x3b3050, 0x2f4256, 0x4b3b34, 0x34503f])), w, h, d, 0, h / 2, 0);
  mesh(g, CONE4, mat(pick([0x5b2a2a, 0x3f3f55, 0x4e3322])), w * 1.08, rh, d * 1.08, 0, h + rh / 2, 0);
  for (let r = 0; r < Math.floor(h / 2.2); r++) for (const zz of [-d * .25, d * .25]) box(g, Math.random() < .65 ? WARM : WIN_OFF, .05, .8, .8, fx, 1.3 + r * 2, zz);
  box(g, mat(0x2a1d18), .06, 1.5, .9, fx, .75, 0);
  return g;
}
function makeTree() {
  const g = new THREE.Group(), h = rand(2.6, 4.8);
  const gm = mat(pick([0x14532d, 0x1b6b3a, 0x0f4a3a]), { emissive: 0x0a3018, emissiveIntensity: .35, metalness: 0, roughness: .9 });
  mesh(g, TRUNK, mat(0x3b2a1f), 1, h * .45, 1, 0, h * .225, 0);
  if (Math.random() < .55) for (let k = 0; k < 3; k++) mesh(g, CONE8, gm, 1.5 - k * .35, h * .42, 1.5 - k * .35, 0, h * .38 + k * h * .24, 0);
  else mesh(g, BALL, gm, 1.5, 1.3, 1.5, 0, h * .55 + .6, 0);
  return g;
}
function makeBush() {
  const g = new THREE.Group();
  mesh(g, BALL, mat(0x1b6b3a, { emissive: 0x0a3018, emissiveIntensity: .3, metalness: 0 }), rand(.7, 1.1), rand(.5, .8), rand(.7, 1.1), 0, .35, 0);
  return g;
}
function makeSign() {
  const g = new THREE.Group();
  box(g, mat(0x232a3d), .2, 4, .2, 0, 2, 0);
  box(g, basic(pick([0x22e3ff, 0xff3d81, 0xffc933])), 3, 1.6, .15, 0, 4.3, 0);
  return g;
}
// ---- Zamonaviy shahar: ko‘p qavatli uylar (derazalari yonib turadi) ----
function winTex(body) {
  const mk = () => { const c = document.createElement('canvas'); c.width = 128; c.height = 192; return c; };
  const c1 = mk(), c2 = mk(), g1 = c1.getContext('2d'), g2 = c2.getContext('2d');
  g1.fillStyle = body; g1.fillRect(0, 0, 128, 192); g2.fillStyle = '#000'; g2.fillRect(0, 0, 128, 192);
  for (let cx = 0; cx < 4; cx++) for (let ry = 0; ry < 6; ry++) {
    const x = cx * 32 + 6, y = ry * 32 + 6;
    g1.fillStyle = '#5f7fa6'; g1.fillRect(x, y, 20, 20);
    if (Math.random() < .55) { g2.fillStyle = Math.random() < .7 ? '#ffd98a' : '#bfe9ff'; g2.fillRect(x, y, 20, 20); }
  }
  const t1 = new THREE.CanvasTexture(c1), t2 = new THREE.CanvasTexture(c2);
  [t1, t2].forEach((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
  return new THREE.MeshStandardMaterial({ map: t1, emissiveMap: t2, emissive: 0xffffff, emissiveIntensity: 1, metalness: .3, roughness: .6 });
}
const BMATS = ['#1c2540', '#2a2c3a', '#22343c'].map(winTex);
const bgc = {};
function bGeo(w, h) {
  const k = w + 'x' + h; if (bgc[k]) return bgc[k];
  const g = new THREE.BoxGeometry(w, h, w * .9), uv = g.attributes.uv;
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const n = f * 4 + i;
    if (f === 2 || f === 3) uv.setXY(n, .02, .02);
    else uv.setXY(n, uv.getX(n) * ((f < 2 ? w * .9 : w) / 8), uv.getY(n) * (h / 12));
  }
  return (bgc[k] = g);
}
function makeBuilding(kind) {
  const g = new THREE.Group(), [w, h] = pick(kind === 'tower' ? [[8, 44], [8, 62], [10, 56], [10, 76]] : [[10, 14], [12, 20], [10, 26]]);
  const m = new THREE.Mesh(bGeo(w, h), pick(BMATS)); m.position.y = h / 2; g.add(m);
  box(g, mat(0x2a3040), w * 1.04, .5, w * .94, 0, h + .25, 0);
  box(g, basic(pick([0x22e3ff, 0xff3d81, 0xffc933])), w * 1.04, .22, w * .94, 0, h * .8, 0);
  if (h >= 44) { box(g, mat(0x2a3040), .18, 4, .18, 0, h + 2.5, 0); box(g, basic(0xff3030), .45, .45, .45, 0, h + 4.6, 0); }
  g.userData.w = w; return g;
}

// ---- Odamlar va ichki ishlar xodimi ----
const SHIRTS = [0xe85d75, 0x4cc9f0, 0xf9c74f, 0x90be6d, 0xb5179e, 0xf8f9fa], PANTS = [0x2b2d42, 0x3a506b, 0x555b6e];
const people = [];
function makePerson(shirt, pants, walk) {
  const g = new THREE.Group(), skin = mat(0xe0b090), pv = () => new THREE.Group();
  const legL = pv(), legR = pv(), armL = pv(), armR = pv();
  legL.position.set(-.13, .85, 0); legR.position.set(.13, .85, 0); armL.position.set(-.33, 1.48, 0); armR.position.set(.33, 1.48, 0);
  box(legL, mat(pants), .2, .85, .22, 0, -.42, 0); box(legR, mat(pants), .2, .85, .22, 0, -.42, 0);
  box(armL, mat(shirt), .13, .6, .13, 0, -.28, 0); box(armR, mat(shirt), .13, .6, .13, 0, -.28, 0);
  g.add(legL); g.add(legR); g.add(armL); g.add(armR);
  box(g, mat(shirt), .5, .65, .3, 0, 1.18, 0);
  mesh(g, BALL, skin, .17, .17, .17, 0, 1.68, 0);
  g.scale.setScalar(1.25);
  g.userData = { person: 1, legL, legR, armL, armR, walk, ph: rand(0, 6.28), dir: Math.random() < .5 ? 1 : -1 };
  people.push(g); return g;
}
function makePolice() {                                    // ichki ishlar xodimi: forma, oq furajka, aks ettiruvchi jilet, tayoqcha
  const p = makePerson(0x1b2a4a, 0x16213a, false);
  box(p, mat(0xeeeeee), .36, .1, .36, 0, 1.88, 0);
  box(p, basic(0xc6ff3d), .52, .12, .32, 0, 1.3, 0);
  box(p.userData.armR, mat(0xffffff), .07, .5, .07, 0, -.7, 0);
  p.userData.sig = true; return p;
}
const addPerson = (parent, x, z, walk) => {
  const p = makePerson(pick(SHIRTS), pick(PANTS), walk); p.position.set(x, .2, z); parent.add(p); return p;
};

// ---- Qishloq: devor, pichan uyumi ----
function makeFence() {
  const g = new THREE.Group();
  for (let k = -2; k <= 2; k++) box(g, mat(0x6b4a2b), .12, 1, .12, 0, .5, k * 1.9);
  box(g, mat(0x7a5632), .06, .1, 8, 0, .8, 0); box(g, mat(0x7a5632), .06, .1, 8, 0, .45, 0);
  return g;
}
function makeHay() { const g = new THREE.Group(); mesh(g, BALL, mat(0xc9a24a, { metalness: 0 }), 1.1, .9, 1.1, 0, .8, 0); return g; }

// ---- Hududlar: shahar va qishloq almashib keladi ----
const scn = [], SLOT = 8.5, WRAP = SLOT * 22, ZONE_LEN = 600;
let travel = 0, lightT = 0, curZone = 'city';
const zoneAt = (ahead) => (Math.floor((travel + Math.max(0, ahead)) / ZONE_LEN) % 2 ? 'village' : 'city');
function clearSlot(sg) {
  sg.traverse((o) => { if (o.userData && o.userData.person) { const i = people.indexOf(o); if (i >= 0) people.splice(i, 1); } });
  for (const c of sg.children.slice()) sg.remove(c);
}
function buildSlot(sg, zone) {
  clearSlot(sg); const s = sg.userData.s;
  if (zone === 'city') {
    box(sg, mat(0x353b4a, { metalness: .1, roughness: .9 }), 3.8, .25, SLOT + .1, s * 8.1, .12, 0);            // piyodalar yo‘lagi
    const b = makeBuilding(Math.random() < .7 ? 'block' : 'tower');
    b.position.set(s * (11.5 + b.userData.w / 2 + rand(0, 2.5)), 0, rand(-1, 1)); sg.add(b);
    if (Math.random() < .4) { const t = makeBuilding('tower'); t.position.set(s * (27 + rand(0, 8)), 0, rand(-2, 2)); sg.add(t); }
    if (Math.random() < .45) { const tr = makeTree(); tr.scale.setScalar(.55); tr.position.set(s * 9.3, .2, rand(-3, 3)); sg.add(tr); }
    if (Math.random() < .1) { const sn = makeSign(); sn.position.set(s * 10, 0, rand(-3, 3)); sg.add(sn); }
    const n = (Math.random() < .5 ? 1 : 0) + (Math.random() < .25 ? 1 : 0);
    for (let k = 0; k < n; k++) addPerson(sg, s * rand(7.4, 9.2), rand(-3.5, 3.5), true);
  } else {
    const h = Math.random() < .62 ? makeHouse(s) : makeTree();
    h.position.set(s * rand(14, 20), 0, rand(-1, 1)); sg.add(h);
    if (Math.random() < .5) box(sg, mat(pick([0x4f7a2e, 0xa88f35, 0x6b8f3a]), { metalness: 0 }), rand(6, 10), .06, SLOT - .6, s * rand(25, 33), .03, 0);   // dala
    const r = Math.random();
    const near = r < .4 ? makeTree() : r < .6 ? makeBush() : r < .85 ? makeFence() : makeHay();
    near.position.set(s * rand(9.4, 11.5), 0, rand(-1, 1)); sg.add(near);
  }
}
for (let i = 0; i < 22; i++) for (const s of [-1, 1]) {
  const g = new THREE.Group(); g.userData.s = s; g.position.set(0, 0, 10 - i * SLOT); road.add(g); scn.push(g);
}
scn.forEach((g) => buildSlot(g, zoneAt(-g.position.z)));

// ---- Piyodalar o‘tish joyi, svetofor va militsioner ----
const LAMP = { r: [0xff2a2a, 0x3a0d0d], y: [0xffd23a, 0x3a300d], g: [0x34ff6a, 0x0d3a1a] };
const lightAt = (off) => { const t = (lightT + off) % 15; return t < 6.5 ? 'g' : t < 8 ? 'y' : 'r'; };
const xings = [], XW = 520, XZ = [-150, -410], FINE = 50;
function makeXing() {
  const g = new THREE.Group(), white = basic(0xe8ecf8), pole = mat(0x232a3d), headM = mat(0x0c0e14);
  const lamps = { r: new THREE.MeshBasicMaterial({ color: LAMP.r[1] }), y: new THREE.MeshBasicMaterial({ color: LAMP.y[1] }), g: new THREE.MeshBasicMaterial({ color: LAMP.g[1] }) };
  for (let k = 0; k < 8; k++) box(g, white, .75, .03, 3.2, -5.25 + k * 1.5, .02, 0);                          // zebra
  box(g, white, LW * 2, .03, .35, LW, .02, 2.6); box(g, white, LW * 2, .03, .35, -LW, .02, -2.6);           // to‘xtash chiziqlari
  box(g, pole, .22, 6, .22, 7.1, 3, -1.2); box(g, pole, 11.4, .2, .2, 1.4, 5.9, -1.2);                       // svetofor ustuni va yo‘l ustidagi tayanch
  for (const hx of [3, -3]) {
    box(g, headM, .6, 1.6, .45, hx, 5.0, -1.2);
    box(g, lamps.r, .34, .34, .1, hx, 5.5, -.95); box(g, lamps.y, .34, .34, .1, hx, 5.0, -.95); box(g, lamps.g, .34, .34, .1, hx, 4.5, -.95);
  }
  box(g, pole, .2, 3.4, .2, -7.1, 1.7, -1.2); box(g, headM, .5, 1.3, .4, -7.1, 3.8, -1.2);
  box(g, lamps.r, .3, .3, .1, -7.1, 4.15, -1.0); box(g, lamps.y, .3, .3, .1, -7.1, 3.8, -1.0); box(g, lamps.g, .3, .3, .1, -7.1, 3.45, -1.0);
  const cop = makePolice(); cop.position.set(8.0, .2, 3.6); cop.rotation.y = -Math.PI / 2; g.add(cop); cop.userData.xing = g;
  for (const [x, z, ry] of [[8.4, -3.4, -Math.PI / 2], [8.9, -3.9, -Math.PI / 2], [-8.4, 3.2, Math.PI / 2], [-8.9, 3.9, Math.PI / 2]]) {
    const pp = addPerson(g, x, z, false); pp.rotation.y = ry; pp.position.y = .2;
  }
  g.userData.lamps = lamps; g.userData.off = rand(0, 15); g.userData.done = false; g.userData.red = false;
  return g;
}
XZ.forEach((z) => { const x = makeXing(); x.position.z = z; road.add(x); xings.push(x); });

// ---- Chorraha: ko‘ndalang ko‘cha, svetofor, ko‘ndalang transport va burilish ----
const JZ = -280, TURN_DUR = 1.1, TURN_BONUS = 50, asph = mat(0x1a1e2e, { metalness: .2, roughness: .8 });
let turn = null, turnReq = 0;
const crossAt = (off) => { const t = (lightT + off) % 15; return t >= 9 && t < 14 ? 'g' : t >= 14 ? 'y' : 'r'; };
function makeJunction() {
  const g = new THREE.Group(), white = basic(0xe8ecf8), pole = mat(0x232a3d), headM = mat(0x0c0e14), side = mat(0x353b4a, { metalness: .1, roughness: .9 });
  const lamps = { r: new THREE.MeshBasicMaterial({ color: LAMP.r[1] }), y: new THREE.MeshBasicMaterial({ color: LAMP.y[1] }), g: new THREE.MeshBasicMaterial({ color: LAMP.g[1] }) };
  box(g, asph, 240, .1, LW * 4, 0, -.05, 0);                                                              // ko‘ndalang ko‘cha
  box(g, asph, LW * 4, .08, LW * 4, 0, .02, 0);                                                           // chorraha maydoni
  for (const sz of [-1, 1]) for (let k = 0; k < 8; k++) box(g, white, .75, .03, 3.2, -5.25 + k * 1.5, .07, sz * 8);   // zebra
  for (const sx of [-1, 1]) for (let k = 0; k < 8; k++) box(g, white, 3.2, .03, .75, sx * 8, .07, -5.25 + k * 1.5);
  box(g, white, LW * 2, .03, .35, LW, .07, 10.6); box(g, white, LW * 2, .03, .35, -LW, .07, -10.6);      // to‘xtash chiziqlari
  box(g, white, .35, .03, LW * 2, -10.6, .07, LW); box(g, white, .35, .03, LW * 2, 10.6, .07, -LW);
  for (const sx of [-1, 1]) box(g, basic(0xffc933), 58, .02, .1, sx * 41, .03, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, side, 3.8, .25, 4, sx * 8.1, .12, sz * 8.2);   // burchak yo‘laklari
  for (const sx of [-1, 1]) {                                                                              // svetofor
    box(g, pole, .2, 5, .2, sx * 7.4, 2.5, 7.6); box(g, headM, .55, 1.5, .45, sx * 7.4, 5.4, 7.6);
    box(g, lamps.r, .32, .32, .1, sx * 7.4, 5.8, 7.9); box(g, lamps.y, .32, .32, .1, sx * 7.4, 5.4, 7.9); box(g, lamps.g, .32, .32, .1, sx * 7.4, 5.0, 7.9);
  }
  g.userData = { lamps, off: rand(0, 15), done: false, red: false, cars: [], spawnT: 1 };
  return g;
}
const junc = makeJunction(); junc.position.z = JZ; road.add(junc);
function clearCross(j) { for (const c of j.userData.cars) j.remove(c.m); j.userData.cars = []; }
function placeStreet() {                                   // ko‘cha elementlarini boshlang‘ich o‘rniga qo‘yish
  clearCross(junc); junc.position.z = JZ; junc.userData.done = false; junc.userData.off = rand(0, 15); junc.visible = zoneAt(-JZ) === 'city';
  xings.forEach((x, i) => { x.position.z = XZ[i]; x.userData.done = false; x.visible = zoneAt(-XZ[i]) === 'city'; });
}
function spawnCross(j) {
  const dir = Math.random() < .5 ? 1 : -1, c = pick(CARS), m = buildCar(c, pick(PAL)), x0 = -dir * 75;
  m.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2; m.position.set(x0, 0, dir * 1.5); j.add(m);
  j.userData.cars.push({ m, dir, x: x0, v: 10, l: c.h / 20, w: c.w / 24 });
}
function stepJunction(dz, dt) {
  const j = junc, ud = j.userData;
  j.position.z += dz;
  if (j.position.z > 26) { j.position.z -= XW; ud.done = false; ud.off = rand(0, 15); clearCross(j); j.visible = zoneAt(-j.position.z) === 'city'; turnReq = 0; }
  edges.position.z = lineOff % 6;
  const jz = j.position.z, on = j.visible;
  if (on) {
    const st = lightAt(ud.off); ud.red = st === 'r';
    for (const k of ['r', 'y', 'g']) ud.lamps[k].color.setHex(LAMP[k][st === k ? 0 : 1]);
  }
  for (const p of scn) p.visible = !(on && Math.abs(p.position.z - jz) < 10.5);                 // chorrahada binolar bo‘lmaydi
  for (const p of props) p.visible = !(on && Math.abs(p.position.z - jz) < 8);
  for (const e of edgeSegs) e.visible = !(on && Math.abs(edges.position.z + e.position.z - jz) < 9);
  if (on && Math.abs(jz) < 150) { ud.spawnT -= dt; if (ud.spawnT <= 0) { spawnCross(j); ud.spawnT = rand(2.2, 4); } }
  const cg = crossAt(ud.off) === 'g';
  for (const c of ud.cars) {                                                                       // ko‘ndalang transport: yashil chiroqda yuradi
    const ahead = ud.cars.filter((o) => o !== c && o.dir === c.dir && (o.x - c.x) * c.dir > 0).sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x))[0];
    const toLine = (-c.dir * 10.6 - (c.x + c.dir * c.l / 2)) * c.dir;
    let target = 12;
    if (toLine > -.2 && !cg) target = Math.max(0, Math.min(12, (toLine - 1.1) * 2.4));
    if (ahead) target = Math.min(target, Math.max(0, (Math.abs(ahead.x - c.x) - (ahead.l + c.l) / 2 - 1.2) * 2.5));
    c.v += (target - c.v) * Math.min(1, dt * (target < c.v ? 6 : 3)); c.x += c.dir * c.v * dt; c.m.position.x = c.x;
  }
  ud.cars = ud.cars.filter((c) => Math.abs(c.x) < 80 || (j.remove(c.m), false));
  const can = mode === 'classic' && state === 'play' && !paused && !turn && !turnReq && on && jz < -4 && jz > -75;
  $('#turnWrap').classList.toggle('on', can);
}
function beginTurn(dir) { turn = { dir, t: 0, v0: speed, faded: false }; gasing = false; braking = false; beep(520, .12, 'triangle', .08); }
function finishTurn() {
  turn = null; turnReq = 0;
  road.rotation.y = 0; road.position.set(0, 0, 0);
  [...enemies, ...coins].forEach((o) => road.remove(o.m)); enemies = []; coins = [];
  const L = Math.random() < .5 ? 2 : 3; player.lane = L; player.x = laneX(L); player.vx = 0;
  placeStreet(); scn.forEach((g) => buildSlot(g, zoneAt(-g.position.z)));
  spawnT = 1.5; coinDist = 0;
  runCoins += TURN_BONUS; save.coins += TURN_BONUS; storeSoon(); score += TURN_BONUS;
  toast('Yangi ko‘cha! +' + TURN_BONUS + ' tanga', true); beep(988, .15, 'triangle', .09);
  $('#fade').style.opacity = 0;
}
function playJunction(dt) {
  const j = junc, ud = j.userData, jz = j.position.z;
  if (turn) {
    turn.t += dt; const k = Math.min(1, turn.t / TURN_DUR), e = k * k * (3 - 2 * k), th = turn.dir * e * Math.PI / 2;
    road.rotation.y = th; road.position.set(player.x * (1 - Math.cos(th)), 0, player.x * Math.sin(th));
    spawnT = 1.5;
    if (k > .72 && !turn.faded) { turn.faded = true; $('#fade').style.opacity = 1; }
    if (turn.t >= TURN_DUR) finishTurn();
    return;
  }
  if (!j.visible) return;
  if (!ud.done && jz >= -12) {                                                                      // qizil chiroqda o‘tib ketsangiz jarima
    ud.done = true;
    if (player.lane >= 2 && ud.red) {
      { const lost = Math.min(FINE, runCoins); runCoins -= lost; save.coins = Math.max(0, save.coins - lost); storeSoon(); }
      toast('Qizil chiroq! Jarima −' + FINE + ' tanga'); beep(200, .25, 'sawtooth', .1); buzz(80);
    }
  }
  if (turnReq && mode === 'classic' && jz >= -2) { beginTurn(turnReq); return; }
  for (const c of ud.cars) {                                                                        // ko‘ndalang transport bilan to‘qnashuv
    if (c.hit) continue;
    const cz = jz + (c.dir > 0 ? 1.5 : -1.5);
    if (Math.abs(c.x - player.x) < (c.l + player.w) / 2 - .25 && Math.abs(cz) < (c.w + player.l) / 2 - .25) {
      c.hit = true; crumple(c.m);
      if (mode === 'race') { speed *= .5; shake = .7; buzz(60); beep(150, .2, 'sawtooth', .1); } else { crash(c); return; }
    }
  }
}
function requestTurn(dir) {
  const jz = junc.position.z;
  if (mode !== 'classic' || state !== 'play' || paused || turn || turnReq || !junc.visible || jz > -3 || jz < -75) return;
  turnReq = dir; toast(dir < 0 ? 'Chapga buriladi' : 'O‘ngga buriladi', true);
}

function animateLife(dt) {
  for (const x of xings) if (x.visible) {
    const st = lightAt(x.userData.off);
    for (const k of ['r', 'y', 'g']) x.userData.lamps[k].color.setHex(LAMP[k][st === k ? 0 : 1]);
    x.userData.red = st === 'r';
  }
  for (const p of people) {
    const d = p.userData; d.ph += dt * (d.walk ? 6 : 1.6);
    if (d.walk) {
      d.legL.rotation.x = Math.sin(d.ph) * .7; d.legR.rotation.x = -Math.sin(d.ph) * .7;
      d.armL.rotation.x = -Math.sin(d.ph) * .6; d.armR.rotation.x = Math.sin(d.ph) * .6;
      p.position.z += d.dir * 1.1 * dt;
      if (Math.abs(p.position.z) > 3.8) { p.position.z = Math.sign(p.position.z) * 3.8; d.dir = -d.dir; p.rotation.y = d.dir > 0 ? 0 : Math.PI; }
    } else if (d.sig) {
      const target = d.xing && d.xing.userData.red ? 1.6 : .15;
      d.armR.rotation.z += (target - d.armR.rotation.z) * Math.min(1, dt * 6);
    } else d.armR.rotation.z = Math.sin(d.ph) * .04;
  }
}
let toastT = 0;
function toast(msg, info) {
  const t = $('#toast'); t.textContent = msg; t.classList.toggle('info', !!info); t.style.opacity = 1;
  clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = 0; }, 1800);
}
const moon = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false }));
moon.position.set(-40, 42, -150); road.add(moon);
const starPos = new Float32Array(300 * 3);
for (let i = 0; i < 300; i++) { starPos[i * 3] = rand(-140, 140); starPos[i * 3 + 1] = rand(20, 90); starPos[i * 3 + 2] = -rand(60, 160); }
const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })); road.add(stars);

// ---- Marra chizig‘i darvozasi (poyga rejimi) ----
const gate = new THREE.Group(); road.add(gate); gate.visible = false;
{
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 16; const g2 = cv.getContext('2d');
  for (let x = 0; x < 16; x++) for (let y = 0; y < 4; y++) { g2.fillStyle = (x + y) % 2 ? '#fff' : '#111'; g2.fillRect(x * 4, y * 4, 4, 4); }
  const tex = new THREE.CanvasTexture(cv); tex.magFilter = THREE.NearestFilter;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 1.4), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  banner.position.set(0, 5.6, 0); gate.add(banner);
  [-7, 7].forEach((x) => box(gate, mat(0xe8ecff), .4, 6.2, .4, x, 3.1, 0));
  box(gate, basic(0xffffff), 12, .02, .6, 0, .02, 0);
}

// ---- Kunduzgi / tungi rejim ----
function applyTheme() {
  const day = !!save.set.day;
  stage.classList.toggle('lefty', !!save.set.pedalsLeft);
  scene.background.set(day ? 0x8fd0ff : 0x090b14);
  scene.fog.color.set(day ? 0x8fd0ff : 0x090b14); scene.fog.near = day ? 70 : 45; scene.fog.far = day ? 200 : 150;
  hemi.color.set(day ? 0xffffff : 0x9fb4ff); hemi.groundColor.set(day ? 0x7a8a6a : 0x20243a); hemi.intensity = day ? 1.25 : .95;
  sun.color.set(day ? 0xfff2d0 : 0xffffff); sun.intensity = day ? 1.3 : .9;
  pls.forEach((l) => (l.intensity = day ? 0 : 1.3));
  BMATS.forEach((m) => (m.emissiveIntensity = day ? .1 : 1));
  groundMat.color.set(day ? 0x3f9a4a : 0x0d2417);
  stars.visible = !day; moon.material.color.set(day ? 0xffe27a : 0xfff3c4); moon.position.set(day ? 50 : -40, day ? 60 : 42, -150);
  $('#dayBtn').textContent = day ? '☾' : '☀'; $('#dayBtn').title = day ? 'Tungi rejim' : 'Kunduzgi rejim';
}

// ---- Mashina ichi (kamera ichki rejimi uchun): panel, rul, ustunlar ----
scene.add(cam);
const cock = new THREE.Group(); cam.add(cock); cock.visible = false;
const dm = mat(0x0e1018, { metalness: .2, roughness: .7 });
box(cock, dm, 1.9, .34, .7, 0, -.62, -.95);
box(cock, dm, 2.0, .06, 1.4, 0, .62, -.7);
box(cock, basic(0x22e3ff), .5, .02, .06, 0, -.43, -.78);
[-1, 1].forEach((s) => { const pl = box(cock, dm, .09, 1.5, .12, s * .95, .05, -1.05); pl.rotation.z = s * .28; });
const wheel = new THREE.Mesh(new THREE.TorusGeometry(.26, .035, 8, 24), dm);
wheel.position.set(0, -.36, -.62); wheel.rotation.x = -.5; cock.add(wheel);


// ---- Ko‘rgazma zali (menyu): aylanuvchi 3D mashina ----
// 3D ko‘cha chiroqlari
for (let i = 0; i < 14; i++) {
  const s = i % 2 ? 1 : -1, L = new THREE.Group();
  box(L, mat(0x232a3d), .14, 5, .14, 0, 2.5, 0);
  box(L, mat(0x232a3d), 1.1, .1, .1, -s * .55, 5, 0);
  box(L, basic(0xfff2b0), .5, .12, .34, -s * 1.1, 4.92, 0);
  L.position.set(s * 7.2, 0, 10 - i * 13); road.add(L); props.push(L);
}
const room = new THREE.Group(); scene.add(room);
const plat = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.9, .2, 64), mat(0x10162a, { metalness: .6, roughness: .3 })); plat.position.y = -.1; room.add(plat);
const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8, .05, 8, 64), basic(0x22e3ff)); ring.rotation.x = Math.PI / 2; ring.position.y = .02; room.add(ring);
let showCar = null, view = 'room', roomDist = 11, roomLook = .9, roomShift = 0;
function setShowCar(c, col) { if (showCar) room.remove(showCar); showCar = buildCar(c, col); room.add(showCar); }
function setView(v) { view = v; road.visible = v === 'road'; room.visible = v === 'room'; }

// ---- Uchqunlar ----
const SP = 120;
const spk = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size: .4, color: 0xffd36b }));
spk.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SP * 3).fill(-999), 3));
spk.frustumCulled = false; scene.add(spk);
function burst(x, y, z, n) {
  for (let i = 0; i < n; i++) sparks.push({ x, y, z, vx: rand(-7, 7), vy: rand(2, 9), vz: rand(-7, 7), t: 0, life: rand(.4, .9) });
}

// ---------- O‘yin holati ----------
let state = 'menu', player, enemies = [], coins = [], sparks = [];
let score, runCoins, speed = 220, elapsed, spawnT, lineOff = 0, shake = 0, last = 0, car, camX = 0;
const laneX = (i) => (i - 1.5) * LW;                  // 4 polosa: 0-1 qarshi yo‘nalish, 2-3 bizning yo‘nalish
let mode = 'classic', dist = 0, racers = [], finishedAI = 0, rank = 1, cd = 0, goT = 0, bumpCd = 0, dead = false;
const RACE_LEN = 2000;
let paused = false, braking = false, gasing = false;
const COIN_GAP = 20;                                  // tangalar orasidagi masofa: har 20 metrda bitta tanga
let coinDist = 0, coinPause = 0, streakLeft = 0, coinLane = 1, streakVal = 10;
const CAMS = ['Orqa', 'Ichki', 'Yon', 'Tepa', 'Kapot'];
let camMode = (save.set.cam | 0) % CAMS.length;
const lookV = new THREE.Vector3(0, 1, -10), tp = new THREE.Vector3(), tl = new THREE.Vector3();
function setCam(n) { camMode = n; save.set.cam = n; store(); $('#camBtn').textContent = 'Kamera: ' + CAMS[n]; }
$('#camBtn').textContent = 'Kamera: ' + CAMS[camMode];
$('#camBtn').addEventListener('click', () => setCam((camMode + 1) % CAMS.length));

function reset() {
  racers.forEach((r) => road.remove(r.m)); racers = [];
  [...enemies, ...coins].forEach((o) => road.remove(o.m));
  if (player) road.remove(player.m);
  car = carById(save.car);
  const m = buildCar(car, colorOf(car.id)); road.add(m);
  const L0 = mode === 'race' ? 3 : 2;
  player = { lane: L0, x: laneX(L0), m, w: car.w / 24, l: car.h / 20, max: 440 + car.speed * 24, steer: 3.4 + car.hand * .3, vx: 0 };
  enemies = []; coins = []; sparks = [];
  fadeCoins.forEach((f) => road.remove(f.m)); fadeCoins.length = 0; crumples.length = 0;
  rings.forEach((r) => road.remove(r.m)); rings.length = 0; shownCoins = 0; combo = 0; comboT = 0;
  coinDist = 0; coinPause = 0; streakLeft = 0; coinLane = 1;
  travel = 0; curZone = 'city'; scn.forEach((g) => buildSlot(g, zoneAt(-g.position.z)));
  turn = null; turnReq = 0; road.rotation.y = 0; road.position.set(0, 0, 0); $('#fade').style.opacity = 0;
  placeStreet();
  score = 0; runCoins = 0; speed = mode === 'race' ? 0 : 280; elapsed = 0; spawnT = .6; shake = 0; camX = 0;
  finishedAI = 0; dist = 0; rank = 1; bumpCd = 0; goT = 0; dead = false; gate.visible = false; $('#countdown').style.opacity = 0;
  if (mode === 'race') racers = [[2, 0], [3, 8]].map(([lane, d0], i) => {                     // 2 ta raqib mashina
    const c = pick(CARS.filter((x) => x.id !== car.id)), m = buildCar(c, pick(PAL));
    m.position.set(laneX(lane), 0, -d0); road.add(m);
    return { m, c, lane, x: laneX(lane), z: -d0, w: c.w / 24, l: c.h / 20, dist: d0, u: 0, skill: [.97, 1.03][i], max: 520 + rand(0, 70), t: rand(1, 3), done: false };
  });
}
function start(m) {
  mode = m || mode; paused = false; braking = false; gasing = false; reset(); setView('road');
  state = 'ready'; cd = 3;
  stage.classList.add('playing', 'ready'); stage.classList.toggle('race', mode === 'race');
  $('#lblScore').textContent = mode === 'race' ? 'O‘rin' : 'Ball'; $('#score').textContent = mode === 'race' ? '1/3' : '0';
  $('#progBar').style.width = '0'; $('#coins').textContent = '0'; show(null);
}
const crumples = [], fadeCoins = [], rings = [];
let shownCoins = 0, combo = 0, comboT = 0;
const RING = new THREE.RingGeometry(.45, .6, 28);
function crumple(m) {                                              // urilgan mashina parchalanmaydi: faqat ezilib pachaq bo‘ladi
  if (m && !crumples.some((c) => c.m === m)) crumples.push({ m, t: 0, rz: rand(-.08, .08) });
}
function stepCrumples(dt) {
  for (const c of crumples) {
    if (c.t >= 1) continue;
    c.t = Math.min(1, c.t + dt * 5); const k = 1 - Math.pow(1 - c.t, 3);
    c.m.scale.set(1 + .08 * k, 1 - .3 * k, 1 - .22 * k); c.m.position.y = -.1 * k; c.m.rotation.z = c.rz * k;
  }
}
function stepFadeCoins(dt, dz) {                                   // olingan tanga: yumshoq ko‘tarilib, "pop" qilib, halqa bilan so‘nadi
  for (let i = fadeCoins.length - 1; i >= 0; i--) {
    const f = fadeCoins[i]; f.t += dt * 2.4; const e = 1 - Math.pow(1 - Math.min(1, f.t), 3);
    f.m.position.z += dz; f.m.position.y = .9 + e * 1.6; f.m.rotation.y += dt * 12;
    f.m.scale.setScalar(f.s * (f.t < .25 ? 1 + f.t * 2.4 : 1.6 * Math.max(.001, 1 - (f.t - .25) / .75)));
    if (f.t >= 1) { road.remove(f.m); fadeCoins.splice(i, 1); }
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i]; r.t += dt * 2.8; r.m.position.z += dz; r.m.scale.setScalar(1 + r.t * 3.2); r.m.material.opacity = Math.max(0, .9 * (1 - r.t));
    if (r.t >= 1) { road.remove(r.m); rings.splice(i, 1); }
  }
}
function popPickup(c) {                                            // tanga olinganda: halqa, "+50" yozuvi va hisob chipi sakrashi
  const ring = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, depthWrite: false }));
  ring.position.copy(c.m.position); road.add(ring); rings.push({ m: ring, t: 0 });
  const ch = $('#coins').closest('.chip'); ch.classList.remove('bump'); void ch.offsetWidth; ch.classList.add('bump');
  try {
    const v = c.m.getWorldPosition(new THREE.Vector3()); v.y += .6; v.project(cam);
    if (v.z < 1 && v.z > -1) {
      const ui = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui')) || 1, r = stage.getBoundingClientRect();
      const el = document.createElement('div'); el.className = 'pick'; el.textContent = '+' + c.val;
      el.style.left = ((v.x * .5 + .5) * r.width / ui) + 'px'; el.style.top = ((-v.y * .5 + .5) * r.height / ui) + 'px';
      stage.appendChild(el); setTimeout(() => el.remove(), 1000);
    }
  } catch (e) {}
}
function crash(e) {
  state = 'over'; dead = true; shake = .9; buzz(220); beep(90, .5, 'sawtooth', .12);
  crumple(player.m); if (e && e.m) crumple(e.m);
  const s = Math.floor(score);
  if (s > save.best) save.best = s;
  store();
  $('#fScore').textContent = s; $('#fCoins').textContent = '+' + fmt(runCoins);
  $('#overTitle').textContent = 'Halokat!'; $('#lblF1').textContent = 'Ball'; $('#lblF3').textContent = 'Rekord'; $('#fBest').textContent = save.best;
  stage.classList.remove('playing');
  setTimeout(() => show('over'), 650);
}

function move(dir) {
  if (state !== 'play' || paused) return;
  try {                                                         // kamera qanday turmasin: o‘ng bosilsa mashina ekranda ham o‘ngga yurishi kerak
    const a = new THREE.Vector3(player.x, .8, -6).project(cam), b = new THREE.Vector3(player.x + 3, .8, -6).project(cam);
    if (b.x < a.x - .01) dir = -dir;
  } catch (e) {}
  const n = Math.max(0, Math.min(3, player.lane + dir));
  if (n !== player.lane) { player.lane = n; beep(320, .05, 'square', .025); }
}
addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'a', 'A'].includes(e.key)) move(-1);
  if (['ArrowRight', 'd', 'D'].includes(e.key)) move(1);
  if (['c', 'C'].includes(e.key)) setCam((camMode + 1) % CAMS.length);
  if ((e.key === ' ' || e.key === 'Enter') && state === 'ready') $('#goBtn').click();
  if (e.key === ' ' && state !== 'play' && splashDone && !$('#menu').classList.contains('hidden')) start('classic');
});
stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  const r = stage.getBoundingClientRect(), right = e.clientX - r.left >= r.width / 2;
  if (state === 'play') { const t = $(right ? '#tapR' : '#tapL'); t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); }
  let dir = right ? 1 : -1; if (save.set.swap) dir = -dir;
  move(dir);
});

function addCoin(x, z, val) {
  const m = new THREE.Mesh(COIN, COINS[val]); m.scale.setScalar(COIN_SC[val]); m.position.set(x, .9, z); road.add(m); coins.push({ m, x, z, val });
}
function spawn() {
  const lane = Math.floor(Math.random() * 4), x = laneX(lane), onc = lane < 2, z = onc ? -130 : -110;   // 0-1 polosa: qarshi yo‘nalish
  const c = pick(CARS), m = buildCar(c, pick(PAL)); m.position.set(x, 0, z);
  if (onc) m.rotation.y = Math.PI;                                                                       // oldi tomoni bizga qaragan
  road.add(m);
  enemies.push({ m, x, z, onc, v: onc ? rand(130, 220) : rand(110, 190), w: c.w / 24, l: c.h / 20 });
}

// ---------- Poyga rejimi: raqiblar, to‘qnashuv, marra ----------
function hitTraffic(e) {
  if (e.hit) return;
  e.hit = true; speed *= .5; shake = .9; buzz(60); beep(140, .25, 'sawtooth', .1);
  crumple(e.m);
}
function updateRacers(dt) {
  const dfs = { easy: .92, mid: 1, hard: 1.07 }[save.set.diff];
  for (const r of racers) {
    let tgt = Math.min(280 + elapsed * 22 * r.skill * dfs, r.max * dfs);
    const gap = r.dist - dist; if (gap > 60) tgt *= .93; else if (gap < -60) tgt *= 1.07;
    r.u += (tgt * K - r.u) * Math.min(1, dt * 1.4); r.dist += r.u * dt;
    r.t -= dt;
    if (r.t <= 0) {
      r.t = rand(1.5, 3.5);
      const free = [2, 3].filter((l) => !(Math.abs(laneX(l) - player.x) < 2 && Math.abs(r.dist - dist) < 9) && !racers.some((o) => o !== r && o.lane === l && Math.abs(o.dist - r.dist) < 8));
      if (Math.random() < .5 && free.length) r.lane = pick(free);
    }
    r.x += (laneX(r.lane) - r.x) * Math.min(1, dt * 5);
    r.z = -(r.dist - dist);
    r.m.position.set(r.x, 0, r.z); r.m.rotation.y = -(laneX(r.lane) - r.x) * .1; r.m.visible = r.z > -150 && r.z < 14;
    if (!r.done && r.dist >= RACE_LEN) { r.done = true; finishedAI++; }
    if (bumpCd <= 0 && Math.abs(r.x - player.x) < (player.w + r.w) / 2 - .15 && Math.abs(r.z) < (player.l + r.l) / 2 - .25) {
      speed *= .75; r.u *= .8; shake = .5; bumpCd = .8; buzz(30); beep(180, .12, 'square', .08);
    }
  }
  bumpCd -= dt;
}
function finishRace() {
  const place = 1 + finishedAI, reward = [750, 400, 200][place - 1] + runCoins;
  state = 'over'; save.coins += reward - runCoins; store(); buzz(120); beep(place === 1 ? 1175 : 660, .3, 'triangle', .1);
  $('#overTitle').textContent = place === 1 ? 'G‘alaba!' : place + '-o‘rin';
  $('#lblF1').textContent = 'O‘rin'; $('#fScore').textContent = place + '/3';
  $('#lblF3').textContent = 'Vaqt'; $('#fBest').textContent = elapsed.toFixed(1) + ' s';
  $('#fCoins').textContent = '+' + fmt(reward);
  stage.classList.remove('playing');
  setTimeout(() => show('over'), 900);
}

function update(dt) {
  if (paused) return;
  const df = DIFF[save.set.diff];
  if (state === 'play') {
    elapsed += dt;
    if (goT > 0 && (goT -= dt) <= 0) $('#countdown').style.opacity = 0;
    const tgt = Math.min(280 + elapsed * (mode === 'race' ? 22 : 8 * df.ramp), player.max);
    if (turn) speed += (turn.v0 * .55 - speed) * Math.min(1, dt * 4);        // burilishda sekinlashadi
    else if (braking) speed = Math.max(70, speed - 480 * dt);                 // tormoz
    else if (gasing) speed = Math.min(player.max, speed + 260 * dt);          // gaz: mashinaning eng yuqori tezligigacha
    else if (mode === 'race') speed += (tgt - speed) * Math.min(1, dt * 1.6);
    else speed = speed < tgt ? Math.min(tgt, speed + 300 * dt) : Math.max(tgt, speed - 140 * dt);
    score += speed * dt / 18;
    spawnT -= dt;
    if (spawnT <= 0 && !turn) { spawn(); spawnT = rand(.5, .85) * (330 / Math.max(speed, 200)) * 1.5 * df.spawn * (mode === 'race' ? 2.4 : 1) * 1.4; }
    { const w = player.steer;                                                                // silliq burilish: tezlanib, sekinlashib to‘xtaydi
      player.vx += ((laneX(player.lane) - player.x) * w * w - 2 * w * player.vx) * dt; player.x += player.vx * dt; }
    const u = speed * K;
    coinDist += u * dt;                                                   // tanga oqimi: har qadamda bittadan
    while (coinDist >= COIN_GAP) {
      coinDist -= COIN_GAP;
      coinLane = Math.floor(Math.random() * 4);                                                                  // tasodifiy polosada
      addCoin(laneX(coinLane), -110 + coinDist, pickVal());                                                      // har safar yakka tanga
    }
    const zn = zoneAt(0);                                                    // hudud almashganda xabar
    if (zn !== curZone) { curZone = zn; toast(zn === 'city' ? 'Shahar' : 'Qishloq', true); }
    for (const x of xings) {                                                 // qizil chiroqda o‘tib ketsangiz jarima
      if (!x.visible || x.userData.done || x.position.z < -3.6) continue;
      x.userData.done = true;
      if (player.lane >= 2 && lightAt(x.userData.off) === 'r') {
        { const lost = Math.min(FINE, runCoins); runCoins -= lost; save.coins = Math.max(0, save.coins - lost); storeSoon(); } toast('Qizil chiroq! Jarima −' + FINE + ' tanga'); beep(200, .25, 'sawtooth', .1); buzz(80);
      }
    }
    playJunction(dt);
    for (const e of enemies) {
      e.z += (u + (e.onc ? e.v : -e.v) * K) * dt; e.m.position.z = e.z;
      if (!turn && Math.abs(e.x - player.x) < (player.w + e.w) / 2 - .15 && Math.abs(e.z) < (player.l + e.l) / 2 - .25) { if (mode === 'race') hitTraffic(e); else crash(e); }
    }
    for (const c of coins) {
      c.z += u * dt; c.m.position.z = c.z; c.m.rotation.y += dt * 6;
      if (!turn && !c.taken && Math.abs(c.x - player.x) < player.w / 2 + .9 && Math.abs(c.z) < player.l / 2 + 1.1) {
        c.taken = true; runCoins += c.val; save.coins += c.val; storeSoon(); score += c.val; buzz(25);
        combo = comboT > 0 ? Math.min(combo + 1, 8) : 0; comboT = 1.2;                               // ketma-ket tanga: tovush balandlashadi
        beep(760 + c.val * 4 + combo * 45, .09, 'triangle', .09); setTimeout(() => beep(1140 + c.val * 4 + combo * 60, .12, 'triangle', .08), 70);
        popPickup(c);
      }
    }
    if (mode === 'race') {
      dist += u * dt; updateRacers(dt);
      rank = 1 + racers.filter((r) => r.dist > dist).length;
      gate.visible = RACE_LEN - dist < 160; gate.position.z = -(RACE_LEN - dist);
      $('#progBar').style.width = Math.min(100, dist / RACE_LEN * 100) + '%';
      if (dist >= RACE_LEN) finishRace();
    }
    enemies = enemies.filter((e) => e.z < 14 || (road.remove(e.m), false));   // urilgan mashina (pachaq bo‘lib) yo‘lda qoladi, birdan yo‘qolmaydi
    coins = coins.filter((c) => {
      if (c.z < 12 && !c.taken) return true;
      if (c.taken) fadeCoins.push({ m: c.m, t: 0, s: c.m.scale.x }); else road.remove(c.m);
      return false;
    });
    $('#score').textContent = mode === 'race' ? rank + '/3' : Math.floor(score);
    $('#speed').textContent = Math.round(speed * .3) + ' km/s';
    shownCoins += (runCoins - shownCoins) * Math.min(1, dt * 12); if (Math.abs(runCoins - shownCoins) < .5) shownCoins = runCoins;   // hisob silliq sanaladi
    $('#coins').textContent = fmt(Math.round(shownCoins)); comboT -= dt;
  } else if (state === 'count') {
    cd -= dt; speed = 0;
    const n = Math.ceil(cd), el = $('#countdown');
    el.style.opacity = 1; el.style.fontSize = n > 0 ? '' : '64px'; el.textContent = n > 0 ? n : 'Ketdik!';
    if (cd <= 0) { state = 'play'; goT = .9; beep(880, .2, 'square', .08); }
  } else if (state === 'ready') speed = 0;
  else if (state === 'menu') speed = 220;
  else if (state === 'over') speed = Math.max(0, speed - 500 * dt);

  const dz = speed * K * dt * (turn ? .2 : 1);                    // burilishda dunyo deyarli oldinga siljimaydi, mashina atrofida aylanadi
  lineOff += dz; dashes.position.z = lineOff % 12;
  props.forEach((p) => { p.position.z += dz; if (p.position.z > 14) p.position.z -= 182; });
  travel += dz; lightT += dt; stepCrumples(dt); stepFadeCoins(dt, dz);
  scn.forEach((p) => { p.position.z += dz; if (p.position.z > 14) { p.position.z -= WRAP; buildSlot(p, zoneAt(-p.position.z)); } });
  xings.forEach((x) => { x.position.z += dz; if (x.position.z > 14) { x.position.z -= XW; x.userData.done = false; x.visible = zoneAt(-x.position.z) === 'city'; } });
  animateLife(dt);
  stepJunction(dz, dt);
  shake = Math.max(0, shake - dt * 2.5);

  const pa = spk.geometry.attributes.position.array; pa.fill(-999);
  for (const p of sparks) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy -= 9 * dt; }
  sparks = sparks.filter((p) => p.t < p.life && p.y > 0);
  sparks.slice(0, SP).forEach((p, i) => { pa[i * 3] = p.x; pa[i * 3 + 1] = p.y; pa[i * 3 + 2] = p.z; });
  spk.geometry.attributes.position.needsUpdate = true;
}

function render(dt) {
  let fov;
  if (view === 'road') {
    const dx = laneX(player.lane) - player.x, px = player.x, w = player.w, L = player.l, sh = paused ? 0 : rand(-shake, shake);
    player.m.position.x = px; player.m.rotation.y = -dx * .1 - (turn ? road.rotation.y + turn.dir * .32 * Math.sin(Math.PI * Math.min(1, turn.t / TURN_DUR)) : 0);
    player.m.visible = camMode !== 1;
    camX += (px - camX) * Math.min(1, dt * 4);
    let k = Math.min(1, dt * 6);
    if (camMode === 0) { tp.set(camX * .7 + sh * .3, 3.6 + sh * .2, 7.4); tl.set(camX * .5, 1, -10); fov = 62 + Math.max(0, speed - 280) / 360 * 12; }
    else if (camMode === 1) { tp.set(px - w * .2, 1.3 + sh * .05, L * .05); tl.set(px + dx * .4, 1.2, -25); fov = 78; k = 1; }
    else if (camMode === 2) { tp.set(px * .6 + 6.5, 2.6 + sh * .1, 5.5); tl.set(px * .6 - .5, 1, -4); fov = 62; k = Math.min(1, dt * 8); }
    else if (camMode === 3) { tp.set(camX * .6, 21 + sh * .2, 5); tl.set(camX * .6, 0, -7); fov = 55; }
    else { tp.set(px, 1 + sh * .05, -L / 2 - .35); tl.set(px + dx * .4, .9, -30); fov = 76; k = 1; }
    cam.position.lerp(tp, k); lookV.lerp(tl, k); cam.lookAt(lookV);
    if (camMode === 1) cam.rotateZ(-dx * .015);
    cock.visible = camMode === 1 && !dead; wheel.rotation.z = -dx * .12;
  } else {
    cock.visible = false;
    if (showCar) showCar.rotation.y += dt * .7;
    cam.position.set(roomShift, 3.8, roomDist); cam.lookAt(roomShift, roomLook, 0);
    fov = 48;
  }
  if (cam.aspect > 1.15) fov *= .78;                                     // keng ekranda ko‘rish burchagi toraytiriladi
  if (Math.abs(cam.fov - fov) > .01) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix(); }
  renderer.render(scene, cam);
}
function loop(t) {
  const dt = Math.min((t - last) / 1000 || 0, .05); last = t;
  try { update(dt); render(dt); } catch (e) { showErr(e.message); }
  requestAnimationFrame(loop);
}

// ---------- Ekranlar ----------
const screens = Object.fromEntries(['menu', 'garage', 'settings', 'over', 'pause'].map((k) => [k, $('#' + k)]));
function show(name) {
  stage.dataset.screen = name || '';
  if (name) { const t = $('#toast'); if (t) t.style.opacity = 0; }          // ekran ochilganda xabar yopiladi (pauza, natija va hokazo)
  for (const k in screens) screens[k].classList.toggle('hidden', k !== name);
  $$('.wallet').forEach((n) => (n.textContent = fmt(save.coins)));
  $$('.bestv').forEach((n) => (n.textContent = save.best));
  roomDist = name === 'garage' ? 12.5 : 11; roomLook = name === 'garage' ? 0 : .9; roomShift = name === 'garage' && wideNow() ? -3.4 : 0;
  if (name === 'garage') renderGarage();
  if (name === 'settings') renderSettings();
  if (name === 'menu') { state = 'menu'; renderMenuCar(); setView('room'); setShowCar(carById(save.car), colorOf(save.car)); }
}
$$('[data-go]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.tab) setTab(b.dataset.tab);
  show(b.dataset.go);
}));
$('#startBtn').onclick = () => start('classic');
$('#raceBtn').onclick = () => start('race');
$('#retryBtn').onclick = () => start(mode);
$('#goBtn').onclick = () => {                       // "Boshlash" bosilganda o‘yin boshlanadi
  if (state !== 'ready') return;
  stage.classList.remove('ready');
  if (mode === 'race') { state = 'count'; cd = 3; } else { state = 'play'; speed = 280; }
  beep(880, .1, 'square', .08);
};

// ---------- Pauza, tormoz, chiqish ----------
function setPause(on) {
  if (on && (state === 'play' || state === 'count') && !paused) { paused = true; braking = false; gasing = false; show('pause'); }
  else if (!on && paused) { paused = false; show(null); }
}
function quitToMenu() {
  if (state === 'play' || state === 'count') store();
  paused = false; braking = false; gasing = false; $('#countdown').style.opacity = 0;
  stage.classList.remove('playing', 'race', 'ready'); show('menu');
}
$('#pauseBtn').onclick = () => setPause(true);
$('#resumeBtn').onclick = () => setPause(false);
$('#restartBtn').onclick = () => start(mode);
$('#quitBtn').onclick = quitToMenu; $('#exitBtn').onclick = quitToMenu;
function holdBtn(btn, set) {                                   // bosib turiladigan pedal: barmoq chetga sirpansa ham ishlayveradi
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) {} set(state === 'play' && !paused); buzz(8); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => btn.addEventListener(ev, () => set(false)));
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}
holdBtn($('#brakeBtn'), (v) => { braking = v; });
$('#turnL').onclick = () => requestTurn(-1); $('#turnR').onclick = () => requestTurn(1);
holdBtn($('#gasBtn'), (v) => { gasing = v; });
$('#steerL').addEventListener('pointerdown', (e) => { e.preventDefault(); move(-1); });      // chapga / o‘ngga tugmalari
$('#steerR').addEventListener('pointerdown', (e) => { e.preventDefault(); move(1); });
addEventListener('keydown', (e) => {
  if (['p', 'P', 'Escape'].includes(e.key)) setPause(!paused);
  if (['ArrowDown', 's', 'S'].includes(e.key)) braking = state === 'play' && !paused;
  if (['ArrowUp', 'w', 'W'].includes(e.key)) gasing = state === 'play' && !paused;
  if (['q', 'Q'].includes(e.key)) requestTurn(-1);
  if (['e', 'E'].includes(e.key)) requestTurn(1);
});
addEventListener('keyup', (e) => { if (['ArrowDown', 's', 'S'].includes(e.key)) braking = false; if (['ArrowUp', 'w', 'W'].includes(e.key)) gasing = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { setPause(true); store(); } });
addEventListener('pagehide', store);
$('#dayBtn').addEventListener('click', () => { save.set.day = !save.set.day; store(); applyTheme(); renderSettings(); });

// ---------- Garaj va do‘kon (alohida rejimlar, 3D ko‘rinish) ----------
let idx = 0, gmode = 'garage';
const glist = () => CARS.filter((c) => owned(c.id) === (gmode === 'garage'));
function setTab(m = 'garage') { gmode = m; idx = Math.max(0, glist().findIndex((c) => c.id === save.car)); }
const step = (d) => { const n = glist().length; if (n) { idx = (idx + d + n) % n; renderGarage(); } };
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);

function renderGarage() {
  const L = glist(), btn = $('#carAction');
  idx = Math.min(idx, Math.max(0, L.length - 1));
  const c = L[idx];
  $$('.wallet').forEach((n) => (n.textContent = fmt(save.coins)));
  $('#gTitle').textContent = gmode === 'garage' ? 'Garaj' : 'Do‘kon';
  setView('room');
  if (!c) {                                          // do‘konda hammasi sotib olingan
    if (showCar) { room.remove(showCar); showCar = null; }
    $('#carName').textContent = 'Hammasi sizniki!';
    $('#carState').textContent = 'Do‘kondagi barcha mashinalar sotib olingan.';
    $('#mSpeed').style.width = $('#mHand').style.width = '0'; $('#dots').innerHTML = '';
    btn.className = 'btn'; btn.textContent = 'Garajga o‘tish'; btn.disabled = false;
    btn.onclick = () => { setTab('garage'); renderGarage(); };
    return;
  }
  const col = colorOf(c.id), has = owned(c.id);
  setShowCar(c, col);
  $('#dots').style.display = '';
  $('#carName').textContent = c.name;
  $('#carState').textContent = has ? (save.car === c.id ? 'Tanlangan mashina' : 'Garajingizda') : fmt(c.price) + ' tanga';
  $('#mSpeed').style.width = c.speed * 10 + '%'; $('#mHand').style.width = c.hand * 10 + '%';
  $('#dots').innerHTML = PAL.map((p, i) => `<button class="dot ${p === col ? 'on' : ''}" data-i="${i}" style="background:${p[0]}" aria-label="Rang ${i + 1}"></button>`).join('');
  $$('.dot').forEach((b) => (b.onclick = () => { save.colors[c.id] = +b.dataset.i; store(); renderGarage(); }));
  btn.className = 'btn' + (has ? '' : ' gold-btn');
  if (has) {
    const sel = save.car === c.id;
    btn.textContent = sel ? 'Tanlangan ✓' : 'Tanlash'; btn.disabled = sel;
    btn.onclick = () => { save.car = c.id; store(); beep(660, .1); renderGarage(); };
  } else {
    const ok = save.coins >= c.price;
    btn.textContent = ok ? `Sotib olish · ${fmt(c.price)} tanga` : `${fmt(c.price)} tanga kerak`; btn.disabled = !ok;
    btn.onclick = () => {
      save.coins -= c.price; save.owned.push(c.id); save.car = c.id; store();
      beep(988, .15, 'triangle'); buzz(40); setTab('garage'); renderGarage();   // sotib olingan mashina garajda ochiladi
    };
  }
}

// ---------- Sozlamalar ----------
function renderSettings() {
  $$('.sw').forEach((b) => { const on = save.set[b.dataset.set]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $$('[data-diff]').forEach((b) => b.classList.toggle('on', b.dataset.diff === save.set.diff));
}
$$('.sw').forEach((b) => b.addEventListener('click', () => { save.set[b.dataset.set] = !save.set[b.dataset.set]; store(); applyTheme(); renderSettings(); beep(500, .06); }));
$$('[data-diff]').forEach((b) => b.addEventListener('click', () => { save.set.diff = b.dataset.diff; store(); renderSettings(); }));

// ---------- Garaj tugmasidagi 3D mashina (kichik 3D tasvir) ----------
let snap = null;
function snapCar(id) {
  try {
    if (!snap) {
      const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
      r.setSize(192, 136); r.setClearColor(0x000000, 0);
      const sc = new THREE.Scene(), cm = new THREE.PerspectiveCamera(32, 192 / 136, .1, 50);
      sc.add(new THREE.HemisphereLight(0xbfd0ff, 0x30354f, 1.15));
      const dl = new THREE.DirectionalLight(0xffffff, 1); dl.position.set(4, 8, 6); sc.add(dl);
      const pl = new THREE.PointLight(0x22e3ff, 1, 30); pl.position.set(-5, 3, 4); sc.add(pl);
      cm.position.set(0, 3.2, 9.5); cm.lookAt(0, .8, 0);
      snap = { r, sc, cm };
    }
    const m = buildCar(carById(id), colorOf(id)); m.rotation.y = .75; snap.sc.add(m);
    snap.r.render(snap.sc, snap.cm);
    const url = snap.r.domElement.toDataURL('image/png'); snap.sc.remove(m);
    return url;
  } catch (e) { return ''; }
}
function renderMenuCar() { $('#menuCar').src = snapCar(save.car) || ''; }

// ---------- Yuklanish ekrani: Spark va chiziq ----------
let splashDone = false;
// Yuklanish ekrani: 3D mashina, chiziq va "Yuklanmoqda" yozuvi (ilovaga kirganda va o‘yinga kirganda)
function runLoading(carId, dur, done) {
  const bar = $('#loadBar'), txt = $('#loadText'), t0 = performance.now();
  bar.style.width = '0'; txt.textContent = 'Yuklanmoqda… 0%';
  $('#splash').classList.remove('hidden');
  setView('room'); setShowCar(carById(carId), colorOf(carId));
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1), e = p * p * (3 - 2 * p);
    bar.style.width = e * 100 + '%';
    txt.textContent = 'Yuklanmoqda… ' + Math.round(e * 100) + '%';
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(done, 250);
  })(t0);
}
function refreshFromSave() {
  $$('.wallet').forEach((n) => (n.textContent = fmt(save.coins)));
  $$('.bestv').forEach((n) => (n.textContent = save.best));
  camMode = (save.set.cam | 0) % CAMS.length; $('#camBtn').textContent = 'Kamera: ' + CAMS[camMode];
  renderMenuCar(); applyTheme();
}
function runSplash() { $('#menu').classList.add('hidden'); runLoading('spark', 2600, () => cloudInit.then(() => { refreshFromSave(); enterMenu(); })); }
function enterMenu() {
  if (splashDone) return;
  $('#splash').classList.add('hidden'); splashDone = true;
  setShowCar(carById(save.car), colorOf(save.car)); $('#menu').classList.remove('hidden');
}

if (matchMedia('(pointer:fine)').matches) $('.go-wrap .sub').textContent = '← → yoki A D: burilish · ↑ yoki W: gaz · ↓ yoki S: tormoz · Q E: chorrahada burilish · C: kamera · P: pauza';
$('#err').addEventListener('click', () => { $('#err').style.display = 'none'; });

// ---------- Ishga tushirish ----------
applyTheme(); resize(); reset(); show('menu'); runSplash();
requestAnimationFrame(loop);
