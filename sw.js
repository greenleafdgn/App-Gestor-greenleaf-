// Gestal: funciona sin conexión. Cambiar VER en cada versión nueva.
const VER='gestal-1.1',NUCLEO=['./','index.html','estilo.css','cristal.css','cristal/panel.svg','cristal/panel-color.svg','cristal/fondo-color.svg','cristal/fondo-claro.svg','cristal/luz.svg','cristal/pieza-panel.webp','cristal/pieza-gota.webp','figuras/bloques.svg','figuras/ondas.svg','figuras/circulos.svg','figuras/triangulos.svg','figuras/confeti.svg','figuras/manchas.svg','colores.js','i18n.js','instalar.js','app.js','manifest.json','logo.png','cubos.png','desgastado.webp','desconchado.webp','manchas.webp','mancha-roja.webp','iconos/icono-192.png',
  ...['whatsapp','youtube','gmail','maps','facebook','instagram','tiktok','fotos','google','spotify','netflix','amazon','pinterest','wikipedia'].map(n=>`logos/${n}.svg`),'logos/colores.webp',
  'fuentes/fuentes.css','fuentes/PlayfairDisplay-latin.woff2','fuentes/CaveatBrush-latin.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(NUCLEO)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gestal-')&&k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// De la caché al instante y, a la vez, se guarda la última versión de la red
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VER).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
    const red=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(m){e.waitUntil(red.catch(()=>{}));return m}
    return red;
  })));
});
