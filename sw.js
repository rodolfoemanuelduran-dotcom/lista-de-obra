// Lista de Obra · service worker: guarda la app y el catálogo para usarla sin señal.
// Las fotos van en su propio depósito: se guardan a medida que se miran (o todas juntas desde "Acerca de").
const CACHE = 'lista-de-obra-227abf6986';
const IMG = 'lista-de-obra-img-a120431a66';
const FILES = ["./", "index.html", "catalog.json", "logo-red.webp", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
const COVERS = ["img/a001.webp", "img/a007.webp", "img/a008.webp", "img/a009.webp", "img/a013.webp", "img/a017.webp", "img/a021.webp", "img/a030.webp", "img/a031.webp", "img/a051.webp", "img/a053.webp", "img/a085.webp", "img/a094.webp", "img/a099.webp", "img/a100.webp", "img/a101.webp", "img/a102.webp", "img/ak001.webp", "img/ak002.webp", "img/ak003.webp", "img/ak005.webp", "img/ak010.webp", "img/ak019.webp", "img/ak024.webp", "img/ak025.webp", "img/ak027.webp", "img/ak029.webp", "img/aw001.webp", "img/aw002.webp", "img/aw006.webp", "img/aw008.webp", "img/aw022.webp", "img/aw035.webp", "img/aw037.webp", "img/aw039.webp", "img/aw041.webp", "img/aw076.webp", "img/aw103.webp", "img/aw120.webp", "img/c001.webp", "img/c002.webp", "img/c004.webp", "img/c011.webp", "img/d001.webp", "img/d004.webp", "img/d017.webp", "img/d025.webp", "img/d036.webp", "img/d038.webp", "img/d042.webp", "img/d046.webp", "img/d047.webp", "img/d067.webp", "img/d142.webp", "img/d152.webp", "img/d157.webp", "img/d163.webp", "img/d169.webp", "img/d170.webp", "img/d175.webp", "img/d176.webp", "img/d180.webp", "img/dr001.webp", "img/fg001.webp", "img/fg002.webp", "img/fg005.webp", "img/fg008.webp", "img/fg009.webp", "img/fg011.webp", "img/fg013.webp", "img/fg016.webp", "img/fg018.webp", "img/g001.webp", "img/g022.webp", "img/g024.webp", "img/g041.webp", "img/g044.webp", "img/g045.webp", "img/g047.webp", "img/g049.webp", "img/g054.webp", "img/g056.webp", "img/g063.webp", "img/g070.webp", "img/g082.webp", "img/h3001.webp", "img/h3005.webp", "img/h3013.webp", "img/h3020.webp", "img/h3024.webp", "img/h3036.webp", "img/h3037.webp", "img/h3039.webp", "img/h3047.webp", "img/h3068.webp", "img/hf001.webp", "img/hf005.webp", "img/hf010.webp", "img/ip001.webp", "img/ip004.webp", "img/ip005.webp", "img/ip008.webp", "img/ip009.webp", "img/ip014.webp", "img/ip017.webp", "img/ip022.webp", "img/ip035.webp", "img/ip044.webp", "img/pa001.webp", "img/pa008.webp", "img/pa009.webp", "img/pa010.webp", "img/pa011.webp", "img/pa014.webp", "img/pa017.webp", "img/pg001.webp", "img/pg003.webp", "img/pg004.webp", "img/pg005.webp", "img/pg006.webp", "img/pg009.webp", "img/pg012.webp", "img/pm001.webp", "img/pm005.webp", "img/pm006.webp", "img/pm016.webp", "img/pm024.webp", "img/pm030.webp", "img/pm032.webp", "img/pm035.webp", "img/pm046.webp", "img/pm050.webp", "img/rg002.webp", "img/rg008.webp", "img/rg013.webp", "img/rg015.webp", "img/rg016.webp", "img/rg024.webp", "img/rg033.webp", "img/rg040.webp", "img/rg043.webp", "img/tf001.webp", "img/tf004.webp", "img/tf014.webp", "img/tf021.webp", "img/tf023.webp", "img/tf030.webp", "img/tf032.webp", "img/tf039.webp", "img/tf050.webp", "img/tf054.webp", "img/tj001.webp", "img/tj002.webp", "img/tj016.webp", "img/tj019.webp", "img/tj031.webp", "img/tj038.webp", "img/tj040.webp", "img/tj041.webp", "img/tj043.webp", "img/tj051.webp", "img/tm001.webp", "img/tm004.webp", "img/tm012.webp", "img/tm015.webp", "img/tm020.webp", "img/tm022.webp", "img/tm027.webp", "img/tm029.webp", "img/tm032.webp", "img/tm033.webp", "img/tq001.webp", "img/tq002.webp", "img/tq003.webp", "img/tq007.webp", "img/tq008.webp", "img/tq013.webp", "img/tq018.webp", "img/tq034.webp", "img/tr001.webp", "img/tr002.webp", "img/tr005.webp", "img/tr006.webp", "img/tr013.webp", "img/tr018.webp", "img/tr020.webp", "img/tr023.webp", "img/tr025.webp", "img/ts001.webp", "img/ts007.webp", "img/ts008.webp", "img/ts013.webp", "img/ts014.webp", "img/ts016.webp", "img/ts022.webp", "img/ts023.webp", "img/ts024.webp"];
self.addEventListener('install', e => {
  // cache:'reload' = bajar todo de la red, sin usar copias viejas del navegador
  e.waitUntil(Promise.all([
    caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))),
    caches.open(IMG).then(c => Promise.all(COVERS.map(u => c.match(u).then(hit => hit || c.add(new Request(u, {cache: 'reload'})).catch(() => {})))))
  ]).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lista-de-obra-') && k !== CACHE && k !== IMG && k !== CACHE + '-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.includes('/img/')) {
    e.respondWith(caches.open(IMG).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match('index.html'))));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE + '-fonts').then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
