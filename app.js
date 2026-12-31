// GESTAL: panel de apps y páginas de cada persona. Todo se guarda en su dispositivo (localStorage).
(function(){
const $=id=>document.getElementById(id),T=I18N.t;
const COLORES=['#1c4f9c','#8a1050','#c98210','#2f7d4f','#6a3fa8','#b5402a','#1f7a86','#4a5663','#c02f7c'];
// Más colores para rellenar la pantalla de cada app: salen por filas de cinco, tantas como quepan (Julio, 30-12-2026)
const MAS=['#f07c1f','#8bc034','#18a7b5','#7d3fc2','#8a1a3c','#f4b6cf','#f7e08a','#b5e2c0','#a9d4f2','#cdbdf0','#7a4a24','#2f5d2a','#12505e','#1f3f7a','#4b5563','#ff7a6b','#c7a24a','#5fbf8f','#4f8fe6','#b052c4',
  '#0b0b0d','#8d939b','#ffffff','#c9b79c','#a35a3a','#f2d400','#6f7d2b','#62c7d9','#5b5bd6','#d96b9a'];
// Color de una app: el de aquí y, con los botones de cristal, el suyo de cristal.css (--v0 a --v8, con su luz, su letra y su dibujo)
// El color también puede ser uno de MAS o uno propio, guardado como «#rrggbb»
const esHex=c=>/^#[0-9a-f]{6}$/i.test(c),clara=c=>[1,3,5].reduce((s,i,k)=>s+parseInt(c.slice(i,i+2),16)*[.299,.587,.114][k],0)>125;
const tono=i=>{if(esHex(i))return `--c:${i};--v:linear-gradient(${i},${i});--b:color-mix(in srgb,${i} 45%,#fff);--t:${clara(i)?'#0b0b0d':'#fff'};--g:var(--gota2)`;i=COLORES[i]?i:0;return `--c:${COLORES[i]};`+['v','b','t','g'].map(x=>`--${x}:var(--${x}${i})`).join(';')};
const PATRON={
  mas:'<path d="M12 5v14M5 12h14"/>', bien:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', cierra:'<path d="M6 6l12 12M18 6 6 18"/>',
  puntos:'<path d="M12 5.5v.01M12 12v.01M12 18.5v.01" stroke-width="4"/>', estrella:'<path d="m12 3.5 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9L6.700 19.900l1.1-6L3.400 9.800l6-.8z"/>',
  cuadros:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  lista:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6v.01M4.500 12v.01M4.500 18v.01"/>',
  gota:'<path d="M12 3.200c3.600 4.200 6 7.300 6 10.600a6 6 0 0 1-12 0c0-3.300 2.400-6.400 6-10.600Z"/><path d="M9.300 14.200c.2 1.300 1 2.200 2.200 2.500"/>',
  paleta:'<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.600-2.100-.5-1.500.3-2.600 1.900-2.600H18a2.900 2.900 0 0 0 2.900-3C20.900 7.300 16.900 3.500 12 3.500Z"/><path d="M7.500 12v.01M9.800 8v.01M14.500 7.800v.01" stroke-width="3.2"/>',
  letra:'<path d="M4 19.500 10.800 4.500h2.400L20 19.500M7.300 14h9.400"/>',
  estilos:'<rect x="3.200" y="4.500" width="17.600" height="15" rx="3"/><path d="m4.500 17 4.700-4.700 3.300 3.300 2.300-2.300 4.700 4.200"/><path d="M15.500 9v.01" stroke-width="4"/>',
  mundo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/>',
  micro:'<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'
};
const dib=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${PATRON[n]}</svg>`;
// Sugerencias para añadir con un toque, conocidas en todos los países (Julio, 29-12-2026): nombre y dirección (si cambian con el idioma, uno por idioma), color (posición en COLORES), nombre de la app en Google Play y su logo (logos/ y .l-… en cristal.css)
const CATALOGO=[
  ['WhatsApp','whatsapp://send',3,'com.whatsapp','whatsapp'],['YouTube','https://www.youtube.com/',5,'com.google.android.youtube','youtube'],['Gmail','https://mail.google.com/',1,'com.google.android.gm','gmail'],['Maps','https://www.google.com/maps',0,'com.google.android.apps.maps','maps'],
  ['Facebook','https://www.facebook.com/',0,'com.facebook.katana','facebook'],['Instagram','https://www.instagram.com/',4,'com.instagram.android','instagram'],['TikTok','https://www.tiktok.com/',7,'com.zhiliaoapp.musically','tiktok'],[{es:'Fotos',en:'Photos',fr:'Photos',it:'Foto'},'https://photos.google.com/',2,'com.google.android.apps.photos','fotos'],
  ['Google','https://www.google.com/',6,'com.google.android.googlequicksearchbox','google'],['Spotify','https://open.spotify.com/',3,'com.spotify.music','spotify'],
  ['Netflix','https://www.netflix.com/',1,'com.netflix.mediaclient','netflix'],['Amazon',{es:'https://www.amazon.es/',en:'https://www.amazon.com/',fr:'https://www.amazon.fr/',it:'https://www.amazon.it/'},2,'com.amazon.mShop.android.shopping','amazon'],['Pinterest','https://www.pinterest.com/',1,'com.pinterest','pinterest'],['Wikipedia',{es:'https://es.wikipedia.org/',en:'https://en.wikipedia.org/',fr:'https://fr.wikipedia.org/',it:'https://it.wikipedia.org/'},7,'org.wikipedia','wikipedia'],
  ['Colores','https://colores.greenleafdgn.com/',4,,'colores']
];

const enIdioma=x=>typeof x==='string'?x:x[I18N.idioma]||x.en,formas=x=>typeof x==='string'?[x]:Object.values(x);
const deLista=u=>CATALOGO.find(c=>formas(c[1]).includes(u));

// ---- DATOS ----
const CLAVE='gestal-datos';
let D={apps:[],orden:'nombre',vista:'cuadros'};
try{const g=JSON.parse(localStorage.getItem(CLAVE));if(g&&Array.isArray(g.apps))D={...D,...g}}catch(e){}
// Las de Google van sin «Google» delante (Julio, 30-12-2026), también en las que ya estaban puestas con el nombre de la lista
for(const a of D.apps)if(/^Google (Maps|Fotos|Photos|Foto)$/.test(a.nombre)&&deLista(a.url))a.nombre=a.nombre.slice(7);
// Una app de la lista cuyo nombre cambia con el idioma («Fotos», «Photos») sigue al idioma de la app, si la persona no se lo ha cambiado
const traduce=()=>{for(const a of D.apps){const n=deLista(a.url)?.[0];if(n&&typeof n!=='string'&&formas(n).includes(a.nombre))a.nombre=enIdioma(n)}};traduce();
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}};
const nuevoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let filtro='todas',busca='';
// Solo páginas web (y los enlaces de la lista de sugerencias)
function direccion(s){
  s=s.trim();if(deLista(s))return s;
  if(!/^https?:\/\//i.test(s)){if(/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(s))return null;s='https://'+s}
  try{const u=new URL(s);return /^https?:$/.test(u.protocol)&&/^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname)?u.href:null}catch(e){return null}}
const normal=s=>s.toLowerCase().normalize('NFD').replace(/\p{Mn}+/gu,'').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
function ordenadas(){
  const a=[...D.apps],n=(x,y)=>x.nombre.localeCompare(y.nombre,I18N.region,{sensitivity:'base'});
  if(D.orden==='nombre')a.sort(n);else if(D.orden==='uso')a.sort((x,y)=>(y.usos||0)-(x.usos||0)||n(x,y));else if(D.orden==='nuevas')a.sort((x,y)=>y.fecha-x.fecha);
  return a}

// Acceso rápido: las favoritas, tantas como se quiera, con su propio orden en D.acceso; las nuevas van al final
if(!Array.isArray(D.acceso))D.acceso=ordenadas().filter(a=>a.fav).map(a=>a.id);
const accesos=()=>{const p=a=>{const i=D.acceso.indexOf(a.id);return i<0?D.acceso.length:i};return D.apps.filter(a=>a.fav).sort((a,b)=>p(a)-p(b))};
function cambiaFav(a){a.fav=!a.fav;if(a.fav)D.acceso=[...D.acceso.filter(i=>i!==a.id),a.id];guarda()}

// Grupos: los que cree cada persona, en D.grupos y en su orden, aunque estén vacíos. Cada app está en uno o en ninguno.
// Los propuestos se guardan con «#» y cambian con el idioma; los demás, con su nombre.
const PROPUESTOS=['#compras','#salud'];
// Un propuesto que ya no existe deja la app sin grupo
D.apps.forEach(a=>{if(a.grupo?.[0]==='#'&&!PROPUESTOS.includes(a.grupo))a.grupo=''});
const nomGrupo=g=>g[0]==='#'?T('g_'+g.slice(1)):g;
const asegura=g=>{if(g&&!D.grupos.includes(g))D.grupos=[...D.grupos,g]};
D.grupos=(Array.isArray(D.grupos)?D.grupos:[]).filter(g=>typeof g==='string'&&(g[0]!=='#'||PROPUESTOS.includes(g)));
D.apps.forEach(a=>asegura(a.grupo));
const ideas=()=>PROPUESTOS.filter(g=>!D.grupos.includes(g)),todosGrupos=()=>[...D.grupos,...ideas()];
// Si ya hay un grupo con ese nombre, se usa ese
const grupoDe=s=>{s=s.replace(/^[#\s]+/,'').trim();const n=x=>normal(x)||x;return s&&(todosGrupos().find(g=>n(nomGrupo(g))===n(s))||s)};
const enFiltro=a=>filtro==='todas'||(filtro==='favoritas'?a.fav:a.grupo===filtro.slice(2));

// ---- PIEZAS ----
function el(tag,props={},...hijos){
  const e=document.createElement(tag);
  for(const k in props){const v=props[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==undefined&&v!==false)e.setAttribute(k,v===true?'':v)}
  e.append(...hijos.filter(h=>h!=null));return e}
// Logo: el de la lista si la dirección es de una de sus apps; en las demás páginas, el icono que tenga la propia página (se le pide solo a ella,
// a nadie más). Sin logo, o si la persona elige un color (a.inicial), la inicial.
const llana=u=>u.replace(/^https?:\/\/(www\.)?/i,'').toLowerCase();
const logoDe=u=>u?deLista(u)?.[4]||CATALOGO.flatMap(c=>formas(c[1]).map(f=>[llana(f),c[4]])).filter(([f])=>llana(u).startsWith(f)).sort((x,y)=>y[0].length-x[0].length)[0]?.[1]:'';
const prueba=src=>new Promise(ok=>{const i=new Image();i.referrerPolicy='no-referrer';i.onload=()=>ok(Math.min(i.naturalWidth,i.naturalHeight)>=32);i.onerror=()=>ok(false);setTimeout(ok,9000,false);i.src=src});
const BUSCADOS=new Map();
function buscaLogo(url){
  const u=new URL(url),base='https://'+u.host,l=[base+'/apple-touch-icon.png',base+'/favicon.ico'];
  if(/(^|\.)greenleafdgn\.(com|github\.io)$/.test(u.hostname))l.unshift(new URL('iconos/icono-180.png',base+u.pathname.replace(/[^/]*$/,'')).href);
  if(!BUSCADOS.has(l[0]))BUSCADOS.set(l[0],(async()=>{for(const x of l)if(await prueba(x))return x;return ''})());
  return BUSCADOS.get(l[0])}
function cubo(a,cl=''){
  const e=el('span',{class:'cubo '+cl,style:tono(a.color),'aria-hidden':'true'}),inicial=()=>{e.className='cubo '+cl;e.replaceChildren([...a.nombre.trim()][0]?.toUpperCase()||'')};
  const pon=(src,c)=>{e.className=`cubo ${cl} logo ${c}`;e.replaceChildren(el('img',{src,alt:'',draggable:'false',referrerpolicy:'no-referrer',onerror:inicial}))};
  const l=a.inicial?'':logoDe(a.url);
  if(l)pon(`logos/${l}.${l==='colores'?'webp':'svg'}`,'l-'+l);
  else{inicial();
    if(a.id&&!a.inicial&&/^http/.test(a.url)){if(/^https:/.test(a.logo))pon(a.logo,'l-web');
      else buscaLogo(a.url).then(x=>{if(!x)return;if(a.logo!==x){a.logo=x;guarda()}pon(x,'l-web')})}}
  return e}
const abre=a=>()=>{a.usos=(a.usos||0)+1;guarda()};
// En Android, «whatsapp://send» a secas responde «no se puede abrir»; este abre WhatsApp en «Enviar a…» (probado en el móvil de Julio, 31-12-2026).
// Solo cambia lo que se abre: lo guardado sigue igual, y en iPhone, también
const destino=u=>u==='whatsapp://send'&&/Android/i.test(navigator.userAgent)?'intent://send/?text=%20#Intent;scheme=whatsapp;package=com.whatsapp;end':u;
const enlace=(a,...h)=>el('a',{href:destino(a.url),target:/^http/.test(a.url)?'_blank':undefined,rel:'noopener',onclick:abre(a)},...h);
const bot=(k,cl,fn,d)=>el('button',{class:'bot '+cl,type:'button',onclick:fn},d?el('span',{html:dib(d),style:'display:flex'}):null,T(k));
let reloj=0;
function aviso(texto,accion,fn){
  clearTimeout(reloj);$('aviso').replaceChildren(el('span',{},texto),...(accion?[el('button',{type:'button',onclick(){$('aviso').replaceChildren();fn()}},accion)]:[]));
  reloj=setTimeout(()=>$('aviso').replaceChildren(),accion?4000:2500)}

// ---- MENÚ DE ORDENAR: se abre junto a su botón, hacia abajo o hacia arriba según el sitio que haya ----
const ORDENES=[['nombre','oNombre'],['uso','oUso'],['nuevas','oNuevas'],['mio','oMio']];
if(!ORDENES.some(o=>o[0]===D.orden))D.orden='nombre';
const menu=$('menuOrden');
function cierraMenu(foco){if(menu.hidden)return;menu.hidden=true;$('orden').setAttribute('aria-expanded','false');if(foco)$('orden').focus({preventScroll:true})}
function abreMenu(){
  menu.replaceChildren(...ORDENES.map(([v,k])=>el('button',{type:'button',role:'menuitemradio','aria-checked':String(v===D.orden),onclick(){D.orden=v;guarda();pinta();cierraMenu(true)}},el('span',{},T(k)),v===D.orden?el('span',{html:dib('bien'),style:'display:flex'}):null)));
  menu.hidden=false;$('orden').setAttribute('aria-expanded','true');
  const r=$('orden').getBoundingClientRect(),h=menu.offsetHeight+16;menu.classList.toggle('sube',r.bottom+h>innerHeight&&r.top>h);
  menu.querySelector('[aria-checked=true]').focus({preventScroll:true})}
$('orden').addEventListener('click',()=>menu.hidden?abreMenu():cierraMenu());
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menuOrden,#orden'))cierraMenu()});
menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!e.relatedTarget.closest('#menuOrden,#orden'))cierraMenu()});
menu.addEventListener('keydown',e=>{
  const l=[...menu.children],i=l.indexOf(document.activeElement),n={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:l.length-1}[e.key];
  if(e.key==='Escape'){e.preventDefault();cierraMenu(true)}else if(n!==undefined){e.preventDefault();l[(n+l.length)%l.length].focus()}});

// Filas de acceso rápido y de grupos: se deslizan hacia los lados y se difuminan por donde hay más
const FILAS=[$('tira'),$('fichas')];
function bordes(){for(const f of FILAS){const x=f.scrollLeft;f.classList.toggle('izq',x>4);f.classList.toggle('der',x<f.scrollWidth-f.clientWidth-4)}
  // Puntos bajo el acceso rápido: por qué parte de la fila se va
  const t=$('tira'),p=$('paginas'),n=Math.ceil(t.children.length/4),max=t.scrollWidth-t.clientWidth,va=max>4?Math.round(t.scrollLeft/max*(n-1)):0;
  if(p.children.length!==(n>1?n:0))p.replaceChildren(...Array.from({length:n>1?n:0},()=>el('i')));
  [...p.children].forEach((e,i)=>e.classList.toggle('va',i===va))}
function verFicha(foco){
  const f=$('fichas'),b=[...f.children].find(b=>b.dataset.filtro===filtro);if(!b)return;if(foco)b.focus({preventScroll:true});
  f.scrollTo({left:b.offsetLeft-(f.clientWidth-b.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
FILAS.forEach(f=>f.addEventListener('scroll',bordes,{passive:true}));addEventListener('resize',bordes);

// ---- PANTALLA PRINCIPAL ----
function pinta(){
  if(filtro.startsWith('g:')&&!D.grupos.includes(filtro.slice(2)))filtro='todas';
  const hay=D.apps.length>0;
  $('conApps').hidden=$('fichas').hidden=!hay;$('buscar').hidden=$('voz').hidden=!hay;
  $('acceso').hidden=!!busca||filtro!=='todas';
  $('tira').replaceChildren(...accesos().map(a=>{const e=enlace(a,cubo(a),el('span',{class:'nom'},a.nombre));e.dataset.id=a.id;return e}),
    el('button',{class:'nuevo',type:'button','aria-label':T('accPon'),onclick:eligeAccesos},el('span',{class:'cubo',html:dib('mas')}),el('span',{class:'nom'},T('accNuevo'))));
  $('fichas').replaceChildren(...[['todas',T('todas')],['favoritas',T('favoritas')],...D.grupos.map(g=>['g:'+g,nomGrupo(g),g])].map(([f,n,g])=>
    el('button',{class:'ficha',type:'button','data-filtro':f,'data-id':g,'aria-pressed':String(f===filtro),onclick(){filtro=f;pinta();verFicha(true)}},el('span',{},n))),
    el('button',{class:'ficha nueva',type:'button',onclick:grupos},el('span',{html:dib('mas'),style:'display:flex'}),T('grupos')));
  bordes();
  const cuadros=D.vista==='cuadros';
  $('vista').innerHTML=dib(cuadros?'lista':'cuadros');$('vista').setAttribute('aria-label',T(cuadros?'verLista':'verCuadros'));
  $('orden').setAttribute('aria-label',`${T('ordenar')}: ${T(ORDENES.find(o=>o[0]===D.orden)[1])}`);$('lista').className=cuadros?'cuadros':'';
  const q=normal(busca).replace(/^google (?=.)/,''),ver=ordenadas().filter(a=>enFiltro(a)&&(!q||normal(a.nombre).includes(q)));
  $('lista').replaceChildren(...ver.map(a=>el('li',{'data-id':a.id},enlace(a,cubo(a),el('span',{class:'nom'},a.nombre)),
    el('button',{class:'lis',type:'button','aria-pressed':String(!!a.fav),'aria-label':T(a.fav?'favQuita':'favPon',{n:a.nombre}),html:dib('estrella'),onclick(){cambiaFav(a);pinta()}}),
    el('button',{class:'lis',type:'button','aria-label':T('opciones',{n:a.nombre}),html:dib('puntos'),onclick:()=>opciones(a)}))));
  $('vacio').hidden=ver.length>0;$('verTodas').hidden=!hay;
  const g=!q&&filtro.startsWith('g:')?filtro.slice(2):'',k=!hay?['vacioT','vacioP']:q?['nadaT','nadaP']:g?['','gNadaP']:['favoritas','nadaF'];
  $('verTodas').textContent=T(g?'gElegir':'verTodas');
  $('vacioT').textContent=g?nomGrupo(g):T(k[0]);$('vacioP').textContent=T(k[1]);
  filas()}
// «Buscar una app» se ve entero en todos los idiomas y con todas las letras: si no cabe, un poco más pequeño
const lapiz=document.createElement('canvas').getContext('2d');
function cabe(){
  const i=$('buscar');i.style.fontSize='';if(!i.clientWidth)return;
  const s=getComputedStyle(i),px=parseFloat(s.fontSize),sitio=i.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-2;
  lapiz.font=`${s.fontWeight} ${px}px ${s.fontFamily}`;const pide=lapiz.measureText(i.placeholder).width;
  if(pide>sitio)i.style.fontSize=Math.max(12,Math.floor(px*sitio/pide*2)/2)+'px'}
// Ningún nombre toca los extremos de su casilla (Julio, 30-12-2026): si la palabra más larga no cabe a lo ancho o las dos líneas
// a lo alto, se escribe más pequeño. El margen es el padding de cada casilla, en cristal.css
function nombres(){
  // Los filtros de arriba («Todas», «Favoritas», «Mi menú»), con 12 px libres a cada lado
  const f=[...document.querySelectorAll('.ficha')].filter(b=>b.offsetWidth);f.forEach(b=>{b.style.fontSize='';b.firstElementChild.style.maxWidth=''});
  f.map(b=>{const g=document.createRange();g.selectNodeContents(b);const s=getComputedStyle(b),px=parseFloat(s.fontSize),c=g.getBoundingClientRect();const dos=c.height>px*1.9;let r=c.width,sitio=b.clientWidth-24;
    // Con dos líneas hace falta algo más de sitio, por la curva del botón, y letra más pequeña
    if(dos){sitio-=8;b.firstElementChild.style.maxWidth=sitio+'px';lapiz.font=`${s.fontWeight} ${px}px ${s.fontFamily}`;r=Math.max(...b.textContent.split(/\s+/).map(t=>lapiz.measureText(t).width))}
    
    const x=Math.min(px*(dos?.8:1),px*sitio/r);return [b,x<px?Math.max(11,Math.floor(x*2)/2):0]}).forEach(([b,x])=>{if(x)b.style.fontSize=x+'px'});
  let q=[...document.querySelectorAll('.tira .nom,#lista.cuadros .nom')].filter(n=>n.offsetWidth);
  q.forEach(n=>n.style.fontSize='');
  q=q.map(n=>{const c=n.parentElement,s=getComputedStyle(c),px=parseFloat(s.fontSize);lapiz.font=`${s.fontWeight} ${px}px ${s.fontFamily}`;
    const pide=Math.max(...n.textContent.split(/\s+/).map(t=>lapiz.measureText(t).width)),sitio=c.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-1;
    return {n,c,pie:parseFloat(s.paddingBottom),px:pide>sitio?Math.max(10,Math.floor(px*sitio/pide*2)/2):px,era:px}});
  q.forEach(x=>{if(x.px<x.era)x.n.style.fontSize=x.px+'px'});
  while((q=q.filter(x=>x.px>10&&x.n.getBoundingClientRect().bottom>x.c.getBoundingClientRect().bottom-x.pie+1)).length)q.forEach(x=>x.n.style.fontSize=(x.px-=.5)+'px')}
// Sin casillas cortadas abajo y con la misma distancia entre los grupos, hasta «Añadir apps» incluido (--sep).
// «Mis apps» enseña solo filas enteras y, si hay más, se deslizan dentro, fila a fila
function filas(){
  // La tablet tumbada va en dos columnas y la lista se desliza sola: no hay que medir filas (cristal.css)
  if(document.documentElement.classList.contains('apaisada')){cabe();const r=document.documentElement;for(const v of ['--sep','--celda','--pie'])r.style.removeProperty(v);r.classList.remove('baja');
    $('lista').classList.remove('tope');$('lista').style.maxHeight='';document.querySelector('.abajo').classList.remove('suelto');return nombres()}
  casillas();iguala();nombres()}
// Los redondeos y el alto del pie dejan unos píxeles de diferencia entre lo de encima y lo de debajo de «Añadir apps»: se reparten
function iguala(){
  if(busca||filtro!=='todas')return;
  const l=$('lista'),abajo=document.querySelector('.abajo'),b=$('anadir').getBoundingClientRect(),red=abajo.querySelector('.redes>*').getBoundingClientRect(),t=l.getBoundingClientRect().top;
  const n=l.classList.contains('tope')?l.scrollTop+parseFloat(l.style.maxHeight):1e9,fin=Math.max(0,...[...l.children].map(x=>x.offsetTop-l.firstElementChild.offsetTop+x.offsetHeight).filter(y=>y<=n+1));
  const fila=l.firstElementChild?l.firstElementChild.getBoundingClientRect().top+fin:t,d=(b.top-fila)-(red.top-b.bottom);
  if(fin&&Math.abs(d)<14)document.documentElement.style.setProperty('--pie',(getComputedStyle(abajo).position==='sticky'?d/2:d)+'px')}
function casillas(){
  cabe();
  const l=$('lista'),li=l.firstElementChild,antes=l.scrollTop,abajo=document.querySelector('.abajo'),raiz=document.documentElement;
  // La distancia se mide solo con todo a la vista, para que nada salte al filtrar o buscar
  const todo=!busca&&filtro==='todas';if(todo){for(const v of ['--sep','--celda','--pie'])raiz.style.removeProperty(v);raiz.classList.remove('baja')}
  l.classList.remove('tope');l.style.maxHeight='';abajo.classList.remove('suelto');
  // El recuadro de «no hay apps» no se mete debajo de «Añadir apps»: se recoge o, si no cabe, el pie va detrás
  const v=$('vacio');v.classList.remove('junta');
  if(!v.hidden){const tapa=()=>v.getBoundingClientRect().bottom+scrollY>innerHeight-abajo.offsetHeight+4;if(tapa())v.classList.add('junta');if(tapa())abajo.classList.add('suelto')}
  if(!li||$('conApps').hidden||matchMedia('(max-height:560px)').matches)return;
  let alto=li.offsetHeight;const ancho=li.offsetWidth,hueco=parseFloat(getComputedStyle(l).rowGap)||0;let paso=alto+hueco;const
    boton=()=>innerHeight-abajo.offsetHeight+parseFloat(getComputedStyle(abajo).paddingTop),arriba=()=>l.getBoundingClientRect().top+scrollY;
  if(todo){
    // Seis distancias iguales (siete con el botón de instalar a la vista): cuatro entre los grupos, una encima de «Añadir apps» y otra debajo, hasta las redes (Julio, 30-12-2026)
    const g0=parseFloat(getComputedStyle(raiz).getPropertyValue('--sep'))||0,k=$('instalar').offsetHeight?7:6;
    // Que quepan dos filas (Julio, 31-12-2026): si no caben, lo de en medio se hace más bajo (.baja); encabezado y pie, igual
    // Cuántas casillas van por fila: tres en el móvil, más en la tablet
    const col=l.classList.contains('cuadros')?getComputedStyle(l).gridTemplateColumns.split(' ').length:3;
    const dos=m=>boton()-arriba()+(k-1)*g0-k*m+hueco>=2*((l.clientWidth-10*(col-1))/col*.8+10);
    if(!dos(14)){raiz.classList.add('baja');if(!dos(8))raiz.classList.remove('baja')}
    const baja=raiz.classList.contains('baja'),aire=baja?8:14;paso=(alto=li.offsetHeight)+hueco;
    // En cuadros, si con las casillas hasta un quinto más bajas cabe otra fila, se bajan lo justo
    const libre=boton()-arriba()+(k-1)*g0;
    if(l.classList.contains('cuadros')){
      const sitio=libre-k*aire+hueco,n=Math.min(Math.floor(sitio/(ancho*.8+hueco)),Math.ceil(l.children.length/col));
      if(n>0){raiz.style.setProperty('--celda',Math.min(1,(sitio/n-hueco)/ancho).toFixed(3));alto=li.offsetHeight;paso=alto+hueco}}
    const caben=Math.floor((libre-k*(baja?6:10)+hueco)/paso);
    if(caben>0)raiz.style.setProperty('--sep',Math.min(30,(libre-caben*paso+hueco)/k)+'px')
    // Con lo de en medio más bajo, las dos distancias de abajo (hasta «Añadir apps» y hasta las redes) quedan como las de arriba
    if(baja&&l.children.length>col){const y=e=>e.getBoundingClientRect(),arr=y($('fichas').firstElementChild).top-y(document.querySelector('.cab')).bottom,aba=y($('anadir')).top-(y(l).top+2*paso-hueco);
      if(arr>aba)raiz.style.setProperty('--sep',parseFloat(getComputedStyle(raiz).getPropertyValue('--sep'))-(arr-aba)/3.5+'px')}}
  const libre=boton()-(parseFloat(getComputedStyle(raiz).getPropertyValue('--sep'))||0)-arriba();
  if(l.offsetHeight<=libre+1)return;
  let n=Math.floor((libre+hueco+1)/paso);
  if(n<1){n=1;abajo.classList.add('suelto')} // pantalla baja: «Añadir apps» y el pie van detrás de las filas, sin taparlas
  l.classList.add('tope');l.style.maxHeight=n*paso-hueco+10+'px';l.scrollTop=antes}

// ---- PANTALLAS QUE SE ABREN ENCIMA ----
const hoja=$('hoja');let alCerrar=null;
// Al salir de una pantalla se vuelve a la anterior, no al inicio (Julio, 30-12-2026). «pila» guarda por dónde se ha pasado, con cómo
// volver a pintar cada pantalla; «cierra» sale del todo (Listo, Guardar, Quitar...)
let pila=[];
function paso(id,f){const i=pila.findIndex(p=>p.id===id);
  if(i<0){if(pila.length)pila.at(-1).y=hoja.scrollTop;pila.push({id,f})}else{pila.length=i+1;pila[i].f=f}}
function cierra(){pila=[];hoja.close()}
function atras(){if(pila.length<2)return cierra();pila.pop();const p=pila.at(-1);p.f();hoja.scrollTop=p.y||0}
function abreHoja(titulo,...cuerpo){
  // En Ajustes y todas sus pantallas, el pie no se mueve
  const pie=document.querySelector('footer').cloneNode(true),f=cuerpo.find(c=>c?.classList?.contains('fijo'))||(pila[0]?.id==='ajustes'?fijo():null);
  $('hojaC').replaceChildren(el('div',{class:'arriba'},el('h2',{id:'hojaT',tabindex:'-1'},titulo),el('button',{class:'red',type:'button','aria-label':T(pila.length>1?'volver':'cerrar'),html:dib('cierra'),onclick:atras})),
    el('div',{class:'cuerpo'},...cuerpo.filter(c=>c!==f)),f||pie);f?.append(pie);
  if(!hoja.open){hoja.showModal();document.body.style.overflow='hidden'}
  sueltaPie();hoja.scrollTop=0;$('hojaT').focus({preventScroll:true})}
// Escape y el botón «atrás» del móvil, igual. Si se pulsa atrás dos veces sin tocar nada, el navegador cierra sin preguntar: se reabre
hoja.addEventListener('cancel',e=>{if(pila.length>1&&e.cancelable){e.preventDefault();atras()}});
hoja.addEventListener('close',()=>{if(pila.length>1){hoja.showModal();return atras()}pila=[];document.body.style.overflow='';$('hojaC').replaceChildren();if(alCerrar){alCerrar();alCerrar=null}pinta()});

// Devuelve los datos y, aparte, «Guardar», que va a pie de página (Julio, 30-12-2026)
function formulario(a,alGuardar){
  const nom=el('input',{type:'text',maxlength:'40',autocomplete:'off'}),dir=el('input',{type:'text',inputmode:'url',autocapitalize:'none',autocorrect:'off',spellcheck:'false',autocomplete:'off',placeholder:T('direccionEj')}),err=el('div',{class:'error',role:'alert'});
  nom.value=a?a.nombre:'';dir.value=a?a.url:'';
  const logo=!!a&&(!!logoDe(a.url)||!!a.logo);let elegido=logo&&!a.inicial?'logo':a?a.color:D.apps.length%COLORES.length;
  // Los colores llenan el hueco hasta «Guardar» y el último es siempre «+», para elegir uno propio, como en Ajustes (Julio, 30-12-2026)
  const caja=el('div',{class:'colores paleta'}),titulo=el('legend',{},T('color'));
  const pinta=()=>{
    caja.replaceChildren();
    // De la palabra «Color» (sin el aire de debajo de la letra) a «Guardar»: lo que sobra se reparte igual por encima y por debajo (Julio, 30-12-2026)
    const y=e=>e.getBoundingClientRect(),pie=$('hojaC').querySelector('.como-anadir'),l=y(titulo),letra=parseFloat(getComputedStyle(titulo).fontSize)*.7;
    const base=l.bottom-(l.height-letra)/2,fin=y(hoja).top+hoja.clientHeight-pie.offsetHeight+y(pie.querySelector('.bot')).top-y(pie).top-(err.textContent?err.offsetHeight+4:0),hay=fin-base-hoja.scrollTop;
    const ancho=caja.clientWidth/5,n=Math.max(3,Math.min(8,Math.floor((hay-24)/64))),alto=Math.min(ancho+30,(hay-24)/n),d=Math.round(Math.max(48,Math.min(72,ancho-12,alto-11))),entre=Math.max(8,Math.floor(alto-d));
    caja.style.setProperty('--d',d+'px');caja.style.rowGap=entre+'px';caja.style.marginTop=Math.max(12,(hay-n*d-(n-1)*entre)/2)-(l.bottom-base)+'px';
    const ver=[...(logo?['logo']:[]),...COLORES.keys(),...MAS].slice(0,n*5-1),suyo=!ver.includes(elegido);
    const otro=el('input',{type:'color',value:esHex(elegido)?elegido:COLORES[elegido]||'#3d6b58',class:suyo?'va':undefined,'aria-label':T('col_otro')}),mas=el('span',{class:'cubo otro',html:dib('mas')});
    const tinte=()=>{const c=esHex(elegido)?elegido:COLORES[elegido];mas.style.background=otro.classList.contains('va')?'var(--gota2,none) 0 0/100% 100%,'+c:''};tinte();
    const radios=ver.map((c,i)=>el('label',{},el('input',{type:'radio',name:'color',value:c,checked:c===elegido,'aria-label':c==='logo'?T('suLogo'):T('color')+' '+(i+(logo?0:1)),onchange(){elegido=c;otro.classList.remove('va');tinte()}}),c==='logo'?cubo({...a,inicial:false}):el('span',{class:'cubo',style:tono(c)})));
    otro.addEventListener('input',()=>{elegido=otro.value;radios.forEach(l=>l.firstChild.checked=false);otro.classList.add('va');tinte()});
    caja.append(...radios,el('label',{},otro,mas))};
  caja.pinta=pinta;
  const falla=(t,i)=>{err.textContent=T(t);sueltaPie();i.focus()};
  return [el('form',{id:'datos',class:'cuerpo',style:'margin:0',novalidate:true,onsubmit(e){e.preventDefault();
      const n=nom.value.trim(),u=direccion(dir.value);
      if(!n)return falla('errNombre',nom);
      if(!u)return falla('errDir',dir);
      alGuardar({nombre:n,url:u,...(elegido==='logo'?{inicial:false}:{color:elegido,inicial:logo})})}},
    el('label',{},T('nombre'),nom),el('label',{},T('direccion'),dir),
    el('fieldset',{},titulo,caja),
    err),comoAnadir(el('button',{class:'bot azul',type:'submit',form:'datos'},T('guardar')))]}
const mete=o=>{D.apps.push({id:nuevoId(),fecha:Date.now(),usos:0,fav:false,...o});guarda()};

// Todas las apps en una pantalla, para quitar las que se marquen (Julio, 31-12-2026)
function todasApps(){
  paso('todas',todasApps);
  const fuera=new Set,ul=el('ul',{class:'catalogo quitables'}),quita=bot('quitar','rojo',()=>{
    const idas=D.apps.map((a,i)=>[i,a]).filter(([,a])=>fuera.has(a.id));D.apps=D.apps.filter(a=>!fuera.has(a.id));guarda();cierra();
    aviso(idas.length>1?T('quitadas',{n:idas.length}):T('quitada',{n:idas[0][1].nombre}),T('deshacer'),()=>{idas.forEach(([i,a])=>D.apps.splice(i,0,a));guarda();pinta()})});
  const pon=foco=>{quita.disabled=!fuera.size;ul.replaceChildren(...ordenadas().map((a,i)=>el('li',{},el('button',{type:'button','aria-pressed':String(fuera.has(a.id)),onclick(){if(!fuera.delete(a.id))fuera.add(a.id);pon(i)}},
      cubo(a),el('span',{},a.nombre),el('span',{html:fuera.has(a.id)?dib('bien'):'',style:'display:flex;width:24px;flex:none'})))));
    if(foco!==undefined)ul.children[foco].firstChild.focus({preventScroll:true})};
  // Se ven como botones cuadrados, o en lista (Julio, 31-12-2026); se recuerda
  const vista=el('button',{class:'red',type:'button',onclick(){D.vistaTodas=D.vistaTodas==='lista'?'cuadros':'lista';guarda();forma();ul.mide()}});
  const forma=()=>{const c=D.vistaTodas!=='lista';ul.classList.toggle('botones',c);vista.innerHTML=dib(c?'lista':'cuadros');vista.setAttribute('aria-label',T(c?'verLista':'verCuadros'))};
  porFilas(ul,()=>D.vistaTodas==='lista'?72:112);forma();
  pon();abreHoja(T('todasApps'),el('div',{class:'orden'},el('p',{},T('todasP')),vista),ul,comoAnadir(quita))}
$('todas').addEventListener('click',todasApps);
function anadir(){
  paso('anadir',anadir);
  const boton=c=>{const b=el('button',{type:'button',onclick(){
      const i=D.apps.findIndex(a=>deLista(a.url)===c);if(i<0)mete({nombre:enIdioma(c[0]),url:enIdioma(c[1]),color:c[2]});else{D.apps.splice(i,1);guarda()}pon()}});
    const pon=()=>{const nombre=enIdioma(c[0]),si=D.apps.some(a=>deLista(a.url)===c);b.setAttribute('aria-pressed',si);b.replaceChildren(cubo({nombre,color:c[2],url:enIdioma(c[1])}),el('span',{},nombre),si?el('small',{},T('puesta')):'',el('span',{html:dib(si?'bien':'mas'),style:'display:flex'}))};
    pon();return el('li',{},b)};
  abreHoja(T('anadir'),el('p',{},T('otraP')),bot('otra','',otra,'mas'),el('p',{},T('anadirP')),porFilas(el('ul',{class:'catalogo'},...CATALOGO.map(boton)),()=>72),comoAnadir(bot('listo','azul',()=>cierra())))}
function otra(){paso('otra',otra);abreHoja(T('otra'),...formulario(null,o=>{mete(o);cierra();aviso(T('guardada',{n:o.nombre}))}))}

// Grupos: lista de grupos > apps de ese grupo. También se elige desde las opciones de cada app.
// Con «g», cambia el nombre de ese grupo y «Guardar» va aparte, a pie de página, como en las demás pantallas
function nuevoGrupo(fn,g){
  const i=el('input',{type:'text',maxlength:'24',autocomplete:'off'}),suyo=g?nomGrupo(g):'';i.value=suyo;
  const f=el('form',{id:g?'datos':undefined,class:'cuerpo',style:'margin:0',novalidate:true,onsubmit(e){e.preventDefault();
      const t=i.value.replace(/^[#\s]+/,'').trim(),n=g&&t&&normal(t)===normal(suyo)?(t===suyo?g:t):grupoDe(t);if(n)fn(n);else i.focus()}},
    g?null:el('h2',{},T('gNuevo')),el('label',{},T('gNombre'),i),g?null:el('button',{class:'bot azul',type:'submit'},T('gCrear')));
  return g?[f,comoAnadir(el('button',{class:'bot azul',type:'submit',form:'datos'},T('guardar')))]:f}
const fila=(cub,nombre,si,nota,fn)=>el('li',{},el('button',{type:'button','aria-pressed':String(si),onclick:fn},cub,el('span',{},nombre),nota?el('small',{},nota):'',el('span',{html:dib(si?'bien':'mas'),style:'display:flex'})));
const cuboGrupo=g=>cubo({nombre:nomGrupo(g),color:[...g].reduce((s,x)=>s+x.codePointAt(0),0)%8});
function grupos(){
  paso('grupos',grupos);
  const lista=l=>el('ul',{class:'catalogo'},...l.map(g=>{const n=D.apps.filter(a=>a.grupo===g).length;return fila(cuboGrupo(g),nomGrupo(g),n>0,n?String(n):'',()=>appsDe(g))})),mios=D.grupos,mas=ideas();
  abreHoja(T('grupos'),nuevoGrupo(g=>{asegura(g);guarda();appsDe(g)}),
    ...(mios.length?[el('h2',{},T('gMios')),el('p',{},T('gElige')),lista(mios)]:[]),...(mas.length?[el('h2',{},T('gIdeas')),lista(mas)]:[]))}
function appsDe(g){
  paso('apps',()=>appsDe(g));
  const ul=el('ul',{class:'catalogo'}),pon=foco=>{ul.replaceChildren(...ordenadas().map((a,i)=>fila(cubo(a),a.nombre,a.grupo===g,a.grupo===g?T('gEsta'):a.grupo?nomGrupo(a.grupo):'',()=>{a.grupo=a.grupo===g?'':g;asegura(g);guarda();pon(i)})));
    if(foco!==undefined)ul.children[foco].firstChild.focus({preventScroll:true})};
  pon();abreHoja(nomGrupo(g),el('p',{},T('gApps')),porFilas(ul,()=>72),comoAnadir(
    D.grupos.includes(g)?el('div',{class:'dos'},bot('gRenombra','',()=>renombra(g)),bot('gQuitar','rojo',()=>quitaGrupo(g))):null,
    bot('listo','azul',()=>{asegura(g);guarda();filtro='g:'+g;cierra();verFicha()})))}
// Apps que se quieren en acceso rápido
function eligeAccesos(){
  paso('acceso',eligeAccesos);
  const ul=el('ul',{class:'catalogo'}),pon=foco=>{ul.replaceChildren(...ordenadas().map((a,i)=>fila(cubo(a),a.nombre,!!a.fav,'',()=>{cambiaFav(a);pon(i)})));
    if(foco!==undefined)ul.children[foco].firstChild.focus({preventScroll:true})};
  pon();abreHoja(T('acceso'),el('p',{},T('accP')),porFilas(ul,()=>72),comoAnadir(bot('listo','azul',()=>cierra())))}
function cambiaGrupo(g,otro){D.apps.forEach(a=>{if(a.grupo===g)a.grupo=otro})}
function renombra(g){
  paso('renombra',()=>renombra(g));
  abreHoja(T('gRenombra'),...nuevoGrupo(n=>{if(n!==g){cambiaGrupo(g,n);D.grupos=[...new Set(D.grupos.map(x=>x===g?n:x))];if(filtro==='g:'+g)filtro='g:'+n;guarda()}appsDe(n)},g))}
function quitaGrupo(g){
  const antes=D.grupos,suyas=D.apps.filter(a=>a.grupo===g);cambiaGrupo(g,'');D.grupos=antes.filter(x=>x!==g);guarda();cierra();
  aviso(T('gQuitado',{n:nomGrupo(g)})+'. '+T('gQuitarP'),T('deshacer'),()=>{D.grupos=antes;suyas.forEach(a=>a.grupo=g);guarda();pinta()})}
// Aquí solo se elige; los grupos se crean en «Mi menú» y van saliendo; si son muchos se deslizan por filas enteras, sin pisar el pie (Julio, 30-12-2026)
function grupoPara(a){
  paso('mover',()=>grupoPara(a));
  const pon=g=>{a.grupo=g;asegura(g);guarda();opciones(a)};
  abreHoja(a.nombre,el('p',{},T('gDonde')),porFilas(el('ul',{class:'catalogo'},...todosGrupos().map(g=>fila(cuboGrupo(g),nomGrupo(g),a.grupo===g,'',()=>pon(g)))),()=>72),comoAnadir(...(a.grupo?[bot('gSaca','rojo',()=>pon(''))]:[])))}

function edita(a){paso('editar',()=>edita(a));
  abreHoja(T('editar'),...formulario(a,o=>{if(o.url!==a.url)delete a.logo;Object.assign(a,o);guarda();cierra();aviso(T('guardada',{n:a.nombre}))}))}
function opciones(a){
  paso('opciones',()=>opciones(a));
  const ab=enlace(a,T('abrir'));ab.className='bot azul';
  // «Quitar de Gestal», fijo abajo y en el mismo sitio que «Añadir apps» en la pantalla principal (Julio, 30-12-2026); su nota va encima
  const quita=comoAnadir(el('p',{class:'centro',style:'font-size:18px;font-weight:500'},T('quitarP')),
    bot('quitar','rojo',()=>{const p=D.apps.indexOf(a);D.apps.splice(p,1);guarda();cierra();aviso(T('quitada',{n:a.nombre}),T('deshacer'),()=>{D.apps.splice(p,0,a);guarda();pinta()})}));
  abreHoja(a.nombre,cubo(a,'grande'),ab,
    bot('caract','',()=>caracteristicas(a)),
    bot('editar','',()=>edita(a)),
    el('button',{class:'bot',type:'button',onclick:()=>grupoPara(a)},a.grupo?`${T('grupo')}: ${nomGrupo(a.grupo)}`:T('gAnade')),
    // Solo en las páginas añadidas a mano: las conocidas no hace falta mandarlas (Julio, 30-12-2026)
    /^http/.test(a.url)&&!deLista(a.url)?bot('compartir','',()=>{if(navigator.share)navigator.share({title:a.nombre,url:a.url}).catch(()=>{});
      else navigator.clipboard?.writeText(a.url).then(()=>{cierra();aviso(T('copiado'))},()=>{})}):null,
    quita)}

// Características: ver, actualizar o desinstalar la app. Una web no puede abrir los ajustes de otra app (Android solo deja a Chrome abrir
// lo marcado como BROWSABLE, y esa pantalla no lo está): se abre su ficha de Google Play, que lleva «Desinstalar», y se dan los pasos de Ajustes.
const APPLE=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function caracteristicas(a){
  paso('caract',()=>caracteristicas(a));
  const id=deLista(a.url)?.[3],propia=/^https:\/\/([^/]+\.)?greenleafdgn\.com\//.test(a.url);
  const web='https://play.google.com/store/'+(id?'apps/details?id='+id:'search?c=apps&q='+encodeURIComponent(a.nombre));
  const href=id&&/Android/i.test(navigator.userAgent)?`intent://details?id=${id}#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=${encodeURIComponent(web)};end`:web;
  const pasos=(...k)=>el('ol',{class:'pasos'},...k.map(x=>el('li',{},T(x,{n:a.nombre}))));
  abreHoja(T('caract'),el('div',{class:'quien'},cubo(a),el('strong',{},a.nombre)),
    ...(APPLE?[el('h2',{},T('cDesins')),pasos('cI1','cI2','cI3')]
      :[...(propia?[]:[el('a',{class:'bot azul',href,target:href===web?'_blank':undefined,rel:'noopener'},T(id?'cPlay':'cBusca')),el('p',{class:'caja'},T(id?'cPlayP':'cBuscaP'))]),
        el('h2',{},T('cAjustes')),pasos('cA1','cA2','cA3','cA4'),el('p',{class:'caja'},T('cAjustesP'))]),
    comoAnadir(bot('volver','',()=>opciones(a))))}

function ajustes(){
  paso('ajustes',ajustes);
  const ins=el('button',{type:'button'});
  // La ventana de instalar va en la página: antes se cierra esta
  ins.addEventListener('click',()=>cierra());INSTALAR.boton(ins);
  // Todo junto, sin pasar por «Personalizar»: son pocos botones (Julio, 30-12-2026)
  abreHoja(T('ajustes'),bot('idiomas','',idiomas,'mundo'),ins,bot('co_fondo','',estilos,'estilos'),bot('cristal','',cristal,'gota'),bot('co_texto','',letras,'letra'),
    COLOR.cambiado?bot('co_serie','',()=>{COLOR.deSerie();ajustes()}):null)}
// La «i» del encabezado (Julio, 29-12-2026; antes estaba en Ajustes)
// La «i»: una leyenda encima de la misma pantalla, sin cambiar a otra. Se quita tocando fuera, otra vez la «i» o con Escape
let leyenda=null;
function cierraLeyenda(){if(!leyenda)return;leyenda.remove();$('leyendaFondo')?.remove();leyenda=null;$('info').setAttribute('aria-expanded','false')}
function info(){
  if(leyenda)return cierraLeyenda();
  const b=$('info').getBoundingClientRect(),c=$('info').parentElement.getBoundingClientRect();
  leyenda=el('div',{id:'leyenda',role:'status'},el('strong',{},T('info')),el('p',{},T('queEs')));
  leyenda.style.cssText=`top:${b.bottom+scrollY+10}px;left:${c.left}px;width:${c.width}px`;
  // Debajo, un fondo que difumina la pantalla: tocar fuera solo cierra, sin abrir lo que haya detrás
  document.body.append(el('div',{id:'leyendaFondo',onclick:cierraLeyenda}),leyenda);$('info').setAttribute('aria-expanded','true');
  // Si no cabe debajo de la «i», sube lo justo para verse entera
  leyenda.style.top=Math.max(16,Math.min(b.bottom+10,innerHeight-leyenda.offsetHeight-16))+scrollY+'px'}
document.addEventListener('keydown',e=>{if(e.key==='Escape')cierraLeyenda()});
addEventListener('resize',cierraLeyenda);

// Al tocar un idioma cambia toda la app, también esta ventana
function idiomas(foco){
  paso('idiomas',()=>idiomas());
  abreHoja(T('idiomas'),el('ul',{class:'catalogo',role:'radiogroup','aria-label':T('idiomas')},...I18N.idiomas.map(([c,nombre,region],i)=>{const si=c===I18N.idioma;
      return el('li',{role:'none'},el('button',{type:'button',role:'radio','aria-checked':String(si),lang:region,onclick(){const y=hoja.scrollTop;I18N.pon(c);idiomas(true);hoja.scrollTop=y}},
        el('span',{class:'cubo sigla',style:tono(i),'aria-hidden':'true'},c==='zh'?'中':c.toUpperCase()),el('span',{},nombre),si?el('span',{html:dib('bien'),style:'display:flex'}):null))})));
  if(foco===true)$('hojaC').querySelector('[aria-checked=true]').focus({preventScroll:true})}

// El pie de las pantallas de Ajustes (los colores, su nota y la firma con las redes): se queda fijo abajo y lo de encima se desliza por detrás (Julio, 30-12-2026).
// Criterio para todas: lo que vaya debajo de la lista de opciones va dentro de fijo(). La altura (--alto) la usa estilo.css para taparlo con el mismo fondo
const nota=()=>el('p',{class:'pista'},T('co_nota'));
const mideFijo=window.ResizeObserver&&new ResizeObserver(l=>{for(const {target:t} of l)if(t.isConnected)hoja.style.setProperty('--alto',t.offsetHeight+'px')});
function fijo(...cosas){const f=el('div',{class:'fijo'},cosas.length?el('div',{class:'cuerpo'},...cosas):null);mideFijo?.disconnect();mideFijo?.observe(f);return f}
// El botón de abajo de las pantallas de una app («Quitar de Gestal», «Volver», «Quitar del grupo», «Guardar», «Listo»), en el mismo sitio que «Añadir apps» (Julio, 30-12-2026).
// Si lo de encima no cabe entero en la pantalla, no se queda fijo: va detrás, para no tapar nada
const comoAnadir=(...c)=>{const f=fijo(...c);f.classList.add('como-anadir');return f};
function sueltaPie(){$('hojaC').querySelector('.paleta')?.pinta();const c=$('hojaC'),f=c.querySelector('.como-anadir');if(!f)return;
  // Si falta poco sitio, se juntan las cosas (.junta, .prieta); si aun así no cabe, el pie va detrás
  const no=()=>hoja.scrollHeight>hoja.clientHeight+1;c.classList.remove('junta','prieta');f.classList.remove('suelto');
  if(no())c.classList.add('junta');if(no())c.classList.add('prieta');if(no()){c.classList.remove('junta','prieta');f.classList.add('suelto')}}
addEventListener('resize',sueltaPie);document.fonts?.addEventListener?.('loadingdone',sueltaPie);

// La lista de opciones que va encima del pie fijo se desliza sola y siempre enseña filas enteras, nunca cortadas por el pie (Julio, 30-12-2026).
// Si caben todas, se quedan a su tamaño; si no, las que quepan se reparten el alto. «ideal» da el alto de una fila. Sin flecha (Julio, 21:41).
// Con el móvil tumbado se desliza la pantalla entera
function porFilas(lista,ideal){
  lista.classList.add('desliza');
  const mide=()=>{if(!lista.isConnected)return;
    const y=lista.scrollTop;lista.classList.remove('justa');lista.style.gridAutoRows='';lista.style.removeProperty('--nombre');
    const propia=getComputedStyle(lista).overflowY==='auto',alto=lista.clientHeight-16;
    const nombre=Math.max(0,...[...lista.querySelectorAll('.estilo>span:last-child')].map(n=>n.offsetHeight));if(nombre)lista.style.setProperty('--nombre',nombre+'px');
    const hueco=parseFloat(getComputedStyle(lista).rowGap)||0,sobra=propia&&lista.scrollHeight>lista.clientHeight+1;
    if(sobra){const i=ideal(nombre),n=Math.max(1,Math.floor((alto+hueco)/(i+hueco)+.35));lista.style.gridAutoRows=(alto+hueco)/n-hueco+'px'}
    lista.classList.toggle('justa',sobra);lista.scrollTop=y};
  if(window.ResizeObserver)new ResizeObserver(mide).observe(lista);document.fonts?.ready.then(mide);
  // Se abre siempre por el principio, aunque lo elegido esté más abajo (Julio, 30-12-2026)
  lista.mide=mide;
  return lista}

// Colores sueltos de una parte (fondo o texto), debajo de sus estilos. En Fondo, Botones y Texto, mismo título y mismos círculos (Julio, 30-12-2026). Se ven al momento; colores.js los guarda y cuida que se lea bien.
// Al elegir uno se llama a «elige», y «limpia» quita la marca cuando se toca un estilo
// Son los mismos colores en las tres (Julio, 30-12-2026), y delante el preestablecido de cada fondo, botón o texto. En Botones y Texto, tocar otra vez la opción marcada también quita el color
function sueltos(p,elige){
  const lista=COLOR.lista.fondo,suelto=()=>p==='botones'?COLOR.tono:COLOR.suelto(p),pista=nota(),caja=el('fieldset',{class:'sueltos'});
  const di=()=>pista.textContent=T(suelto()?'co_quita':'co_nota');
  const pon=c=>{if(p==='botones')COLOR.ponTono(c);else COLOR.pon(p,c);di();elige?.()};
  function pinta(){
    const ya=suelto(),suyo=!!ya&&!lista.some(c=>c[1]===ya),tinte=c=>cubo.style.background=c?'var(--gota2,none) 0 0/100% 100%,'+c:'';
    const otro=el('input',{type:'color',value:ya||lista[0][1],class:suyo?'va':undefined,'aria-label':T('col_otro')}),cubo=el('span',{class:'cubo otro',html:dib('mas')});if(suyo)tinte(ya);
    const radios=lista.map(([n,c])=>el('label',{},el('input',{type:'radio',name:'c_'+p,value:c,checked:c===ya,'aria-label':T('col_'+n),onchange(){otro.classList.remove('va');tinte('');pon(c)}}),el('span',{class:'cubo',style:'--c:'+c})));
    otro.addEventListener('input',()=>{radios.forEach(l=>l.firstChild.checked=false);otro.classList.add('va');tinte(otro.value);pon(otro.value)});
    // El primero, el preestablecido, para volver fácil (Julio, 31-12-2026)
    const o=COLOR.original(p);radios.unshift(el('label',{},el('input',{type:'radio',name:'c_'+p,value:'original',checked:!ya,'aria-label':T(o.n),onchange(){otro.classList.remove('va');tinte('');pon(o.c)}}),el('span',{class:'cubo',style:'background:var(--gota2,none) 0 0/100% 100%,'+o.css})));
    caja.replaceChildren(el('legend',{},T('col_otro')),el('div',{class:'colores'},...radios,el('label',{},otro,cubo)));di()}
  pinta();
  return {pinta,caja:fijo(caja,pista)}}

// Fondo: los ya hechos, en miniatura, y los colores sueltos; se aplica al tocarlo y no cambia los botones ni el texto
function estilos(){
  paso('fondo',estilos);
  const ya=COLOR.elegido('fondo'),todos=COLOR.estilos.map(({n,c,css},i)=>el('button',{type:'button',class:'estilo',role:'radio','aria-checked':String(c===ya),onclick(){COLOR.pon('fondo',c);mas.pinta();todos.forEach((b,k)=>b.setAttribute('aria-checked',String(k===i)))}},
    el('span',{class:'mini',style:'background:'+css,'aria-hidden':'true'},el('b',{html:dib('bien')})),el('span',{},T('es_'+n))));
  const mas=sueltos('fondo',()=>todos.forEach((b,i)=>b.setAttribute('aria-checked',String(COLOR.estilos[i].c===COLOR.elegido('fondo')))));
  const lista=porFilas(el('div',{class:'estilos',role:'radiogroup','aria-label':T('co_fondo')},...todos),n=>todos[0].offsetWidth*1.25+8+n);
  abreHoja(T('co_fondo'),lista,mas.caja);lista.mide()}

// Botones: los materiales de render 3D, sobre el fondo que tenga cada uno, y debajo los colores del que está puesto; se aplica al tocarlo
function cristal(){
  paso('botones',cristal);
  const fondo=COLOR.fondoMini(),gama=COLOR.gama;
  const viste=(m,k)=>{const css=COLOR.miniatura(k);m.className='mini '+(css?'tenida':k)+(fondo.oscuro?' noche':'');m.setAttribute('style',`background:${fondo.css};${css}`);if(m.nextSibling)m.nextSibling.textContent=T(gama.find(g=>g.k===k).n)};
  const minis=gama.map(({k})=>{const m=el('span',{'aria-hidden':'true'},el('i',{},'Aa'),el('i',{class:'az'},'Aa'),el('b',{html:dib('bien')}));viste(m,k);return m});
  const todos=gama.map(({k,n},i)=>el('button',{type:'button',class:'estilo',role:'radio','aria-checked':String(k===COLOR.cristal),onclick(){if(k===COLOR.cristal){COLOR.ponTono('');viste(minis[i],k)}COLOR.ponCristal(k);todos.forEach(b=>b.setAttribute('aria-checked',String(b===this)));mas.pinta()}},minis[i],el('span',{},T(n))));
  const mas=sueltos('botones',()=>{const i=gama.findIndex(g=>g.k===COLOR.cristal);viste(minis[i],gama[i].k)}),pie=mas.caja,lista=porFilas(el('div',{class:'estilos gama',role:'radiogroup','aria-label':T('cristal')},...todos),n=>todos[0].offsetWidth*1.08+8+n);
  abreHoja(T('cristal'),lista,pie);lista.mide()}

// Texto: su letra, cada una enseñada con la suya, y su color; se aplica al tocarlo
function letras(foco){
  paso('texto',()=>letras());
  const pie=sueltos('texto').caja,lista=porFilas(el('ul',{class:'catalogo',role:'radiogroup','aria-label':T('letras')},...Object.entries(COLOR.letras).map(([k,familia],i)=>{const si=k===COLOR.letra;
    return el('li',{role:'none'},el('button',{type:'button',role:'radio','aria-checked':String(si),style:'font-family:'+familia,onclick(){const y=hoja.scrollTop,z=lista.scrollTop;if(si)COLOR.pon('texto',COLOR.lista.texto[0][1]);COLOR.ponLetra(k);letras(true);hoja.scrollTop=y;document.querySelector('.desliza').scrollTop=z}},
      el('span',{class:'cubo sigla muestra',style:tono(i%8),'aria-hidden':'true'},'Aa'),el('span',{},T('le_'+k)),si?el('span',{html:dib('bien'),style:'display:flex'}):null))})),()=>70);
  abreHoja(T('co_texto'),lista,pie);lista.mide();
  if(foco===true)$('hojaC').querySelector('[aria-checked=true]').focus({preventScroll:true})}

// ---- VOZ: misma forma de buscar que la app Android (quita «abre», «por favor»...) ----
const RELLENO=new Set('abre abrir abreme ejecuta ejecutar lanza lanzar inicia iniciar arranca pon poner open launch start the please la el los las aplicacion app aplicaciones de por favor abra inicie lanca o os as aplicacao aplicativo ouvre ouvrir ouvrez lancer demarre demarrer l le les application appli s il te vous plait apri aprire aprimi esegui eseguire avvia avviare lancia lanciare metti il lo gli i applicazione applicazioni per favore'.split(' '));
// En chino no hay espacios: «打开» (abre), «请» (por favor)... van pegados al nombre
function limpia(s){const p=normal(s).replace(/^(请|帮我|打开|启动|开启|运行|\s)+/,'').replace(/(应用程序|应用|程序|一下|吧|\s)+$/,'').split(' ').filter(Boolean);while(p.length&&RELLENO.has(p[0]))p.shift();while(p.length&&RELLENO.has(p[p.length-1]))p.pop();if(p.length>1&&p[0]==='google')p.shift();return p.join(' ')}
function puntos(n,q){if(n===q)return 100;if(n.startsWith(q)||q.startsWith(n))return 85;if(n.includes(q))return 70;const s=new Set(n.split(' '));return q.split(' ').every(p=>s.has(p))?60:0}
function encuentra(dichos){
  let varias=[];
  for(const d of dichos){const q=limpia(d);if(!q)continue;
    const l=D.apps.map(a=>[a,puntos(normal(a.nombre),q)]).filter(x=>x[1]>0);if(!l.length)continue;
    const m=Math.max(...l.map(x=>x[1])),b=l.filter(x=>x[1]===m).map(x=>x[0]);if(b.length===1)return b;if(!varias.length)varias=b}
  return varias}
function voz(){
  paso('voz',voz);
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){aviso(T('vozNo'));return}
  const r=new R(),o=el('div',{class:'oye va',html:dib('micro')}),m=el('p',{class:'centro',role:'status'},T('vozOigo')),res=el('div',{class:'cuerpo',style:'margin:0'});
  r.lang=I18N.region;r.maxAlternatives=5;r.interimResults=false;
  let hecho=false;
  const fin=(texto,apps=[])=>{hecho=true;o.classList.remove('va');m.textContent=texto;
    res.replaceChildren(...apps.map(a=>{const e=enlace(a,cubo(a),`${T('abrir')} ${a.nombre}`);e.className='bot azul';e.addEventListener('click',()=>setTimeout(()=>cierra(),300));return e}),bot('vozOtra','',voz,'micro'))};
  r.onresult=e=>{const d=[...e.results[0]].map(x=>x.transcript),a=encuentra(d);fin(a.length?T(a.length>1?'vozVarias':'vozUna'):T('vozFalta',{n:d[0]}),a)};
  r.onerror=e=>{if(!hecho&&e.error!=='aborted')fin(T(/not-allowed|service/.test(e.error)?'vozPermiso':'vozNada'))};
  r.onend=()=>{if(!hecho&&hoja.open)fin(T('vozNada'))};
  if(alCerrar)alCerrar();
  alCerrar=()=>{hecho=true;r.abort()};
  abreHoja(T('vozP'),o,m,res);
  try{r.start()}catch(e){fin(T('vozNada'))}}

// ---- MOVER CON EL DEDO: se deja el dedo sobre una casilla, se levanta y se arrastra (con ratón, basta arrastrar). Al soltar queda en «Mi orden».
// Acceso rápido y grupos guardan cada uno su propio orden ----
(function(){
  const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)');
  let c=null,espera=0; // c: casilla o grupo que se está tocando {e,caja,x,y,x0,y0,dx,dy,va,antes}
  const lateral=()=>c.caja.id!=='lista',hijos=()=>[...c.caja.children].filter(h=>h.dataset.id);
  function empieza(){
    const r=c.e.getBoundingClientRect();c.va=true;c.dx=c.x-r.left;c.dy=c.y-r.top;c.antes=orden();
    cierraMenu();c.e.classList.add('lleva');raiz.classList.add('moviendo');navigator.vibrate?.(20);coloca();requestAnimationFrame(desliza)}
  const orden=()=>hijos().map(h=>h.dataset.id);
  function coloca(){
    const {e,x,y}=c;
    const lado=lateral(),otra=hijos().find(h=>{if(h===e||h.getAnimations().length)return false;const r=h.getBoundingClientRect();return x>r.left&&x<r.right&&(lado||y>r.top&&y<r.bottom)});
    if(otra){
      const l=hijos(),sitios=l.map(h=>h===e?null:h.getBoundingClientRect());
      if(l.indexOf(otra)>l.indexOf(e))otra.after(e);else otra.before(e);
      if(!quieto.matches)l.forEach((h,i)=>{if(h===e)return;const r=h.getBoundingClientRect(),s=sitios[i];if(r.left!==s.left||r.top!==s.top)h.animate([{transform:`translate(${s.left-r.left}px,${s.top-r.top}px)`},{transform:'none'}],{duration:170,easing:'ease-out'})})}
    e.style.transform='none';const b=e.getBoundingClientRect();e.style.transform=`translate(${x-c.dx-b.left}px,${y-c.dy-b.top}px) scale(1.05)`}
  // Cerca de los bordes, la pantalla (o la fila) se desliza sola
  function desliza(){
    if(!c?.va)return;
    const lado=lateral(),p=lado?c.x:c.y,r=$('anadir').getBoundingClientRect(),dentro=!lado&&c.caja.classList.contains('tope')&&c.caja.getBoundingClientRect(),
      fin=lado?innerWidth-40:dentro?dentro.bottom-30:Math.min(innerHeight,r.top)-30,ini=lado?40:dentro?dentro.top+30:70;
    const v=p<ini?-Math.min(14,(ini-p)/4+2):p>fin?Math.min(14,(p-fin)/4+2):0;
    if(v){if(lado)c.caja.scrollLeft+=v;else if(dentro)c.caja.scrollTop+=v;else scrollBy(0,v);coloca()}
    requestAnimationFrame(desliza)}
  function acaba(vale){
    clearTimeout(espera);if(!c)return;
    const {e,va,corre,antes,caja}=c,ids=va&&orden();c=null;if(va||corre)setTimeout(()=>raiz.classList.remove('moviendo'),va?300:50);if(!va)return;
    e.classList.remove('lleva');e.style.transform='';
    if(!vale||ids.join()===antes.join())return pinta();
    if(caja.id!=='lista'){const k=caja.id==='fichas'?'grupos':'acceso';D[k]=ids;guarda();pinta();return aviso(T(k==='grupos'?'gMovido':'accMovido'),T('deshacer'),()=>{D[k]=antes;guarda();pinta()})}
    // Las que se ven cambian entre sí sus sitios; las que no se ven se quedan donde estaban
    const previo={apps:D.apps,orden:D.orden},ver=new Set(ids),cola=ids.map(i=>D.apps.find(a=>a.id===i));
    D.apps=ordenadas().map(a=>ver.has(a.id)?cola.shift():a);D.orden='mio';guarda();pinta();
    aviso(T('movida'),T('deshacer'),()=>{Object.assign(D,previo);guarda();pinta()})}
  for(const caja of [$('lista'),$('tira'),$('fichas')]){
    const fila=caja.id!=='lista'; // con ratón, arrastrar una fila la desliza; para mover algo de sitio, se deja pulsado
    caja.addEventListener('pointerdown',ev=>{
      if(c||!ev.isPrimary||ev.button)return;const e=ev.target.closest('[data-id]'),raton=ev.pointerType==='mouse';if(!e&&!(fila&&raton))return;
      c={e,caja,fila,s0:caja.scrollLeft,id:ev.pointerId,raton,x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,va:false};
      if(hijos().length<2){if(!(fila&&raton))c=null;return}
      if(e&&(fila||!raton))espera=setTimeout(()=>c&&empieza(),380)});
    // Mientras se lleva una casilla, el dedo no desliza la página
    caja.addEventListener('touchmove',ev=>{if(c?.va)ev.preventDefault()},{passive:false});
    caja.addEventListener('contextmenu',ev=>{if(c&&!c.raton)ev.preventDefault()});
    caja.addEventListener('dragstart',ev=>ev.preventDefault())}
  addEventListener('pointermove',ev=>{
    if(!c||ev.pointerId!==c.id)return;c.x=ev.clientX;c.y=ev.clientY;
    if(c.va)return coloca();
    if(c.corre){c.caja.scrollLeft=c.s0-(c.x-c.x0);return}
    if(Math.hypot(c.x-c.x0,c.y-c.y0)>10){if(c.raton&&!c.fila)empieza();else{clearTimeout(espera);if(c.raton){c.corre=true;raiz.classList.add('moviendo')}else c=null}}});
  addEventListener('pointerup',ev=>{if(c&&ev.pointerId===c.id)acaba(true)});
  addEventListener('pointercancel',ev=>{if(c&&ev.pointerId===c.id)acaba(false)});
  // Soltar una casilla no la abre
  addEventListener('click',ev=>{if(raiz.classList.contains('moviendo')&&ev.target.closest('#lista,#tira,#fichas')){ev.preventDefault();ev.stopPropagation()}},true);
})();

// ---- ARRANQUE ----
$('buscar').addEventListener('input',e=>{busca=e.target.value;pinta()});
$('vista').addEventListener('click',()=>{D.vista=D.vista==='lista'?'cuadros':'lista';guarda();pinta()});
$('verTodas').addEventListener('click',()=>{if(!busca&&filtro.startsWith('g:'))return appsDe(filtro.slice(2));filtro='todas';busca=$('buscar').value='';pinta()});
$('anadir').addEventListener('click',anadir);$('ajustes').addEventListener('click',ajustes);$('info').addEventListener('click',info);$('voz').addEventListener('click',voz);
I18N.alCambiar(()=>{cierraLeyenda();traduce();guarda();pinta()});
I18N.aplica();pinta();
INSTALAR.boton($('instalar'));INSTALAR.alEntrar();
addEventListener('resize',filas);document.fonts.ready.then(filas);document.fonts.addEventListener?.('loadingdone',filas);new ResizeObserver(filas).observe($('instalar'));filas();
navigator.storage?.persist?.().catch(()=>{});
})();
