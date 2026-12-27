// GESTAL: panel de apps y páginas de cada persona. Todo se guarda en su dispositivo (localStorage).
(function(){
const $=id=>document.getElementById(id),T=I18N.t;
const COLORES=['#1c4f9c','#8a1050','#c98210','#2f7d4f','#6a3fa8','#b5402a','#1f7a86','#4a5663'];
const PATRON={
  mas:'<path d="M12 5v14M5 12h14"/>', bien:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', cierra:'<path d="M6 6l12 12M18 6 6 18"/>',
  puntos:'<path d="M12 5.5v.01M12 12v.01M12 18.5v.01" stroke-width="4"/>', estrella:'<path d="m12 3.5 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9L6.700 19.900l1.1-6L3.400 9.800l6-.8z"/>',
  cuadros:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  lista:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6v.01M4.500 12v.01M4.500 18v.01"/>',
  micro:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'
};
const dib=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${PATRON[n]}</svg>`;
// Sugerencias para añadir con un toque: nombre, dirección, color (posición en COLORES) y nombre de la app en Google Play
const CATALOGO=[
  ['WhatsApp','whatsapp://send',3,'com.whatsapp'],['YouTube','https://www.youtube.com/',5,'com.google.android.youtube'],['Gmail','https://mail.google.com/',1,'com.google.android.gm'],['Google Maps','https://www.google.com/maps',0,'com.google.android.apps.maps'],
  ['Facebook','https://www.facebook.com/',0,'com.facebook.katana'],['Instagram','https://www.instagram.com/',4,'com.instagram.android'],['TikTok','https://www.tiktok.com/',7,'com.zhiliaoapp.musically'],['Google Fotos','https://photos.google.com/',2,'com.google.android.apps.photos'],
  ['Google','https://www.google.com/',6,'com.google.android.googlequicksearchbox'],['RTVE Play','https://www.rtve.es/play/',5,'rtve.tablet.android'],['El tiempo (AEMET)','https://www.aemet.es/',6,'es.aemet'],['Spotify','https://open.spotify.com/',3,'com.spotify.music'],
  ['Netflix','https://www.netflix.com/',1,'com.netflix.mediaclient'],['Amazon','https://www.amazon.es/',2,'com.amazon.mShop.android.shopping'],['Pinterest','https://www.pinterest.es/',1,'com.pinterest'],['Wikipedia','https://es.wikipedia.org/',7,'org.wikipedia'],
  ['Colores','https://colores.greenleafdgn.com/',4]
];

// ---- DATOS ----
const CLAVE='gestal-datos';
let D={apps:[],orden:'nombre',vista:'cuadros'};
try{const g=JSON.parse(localStorage.getItem(CLAVE));if(g&&Array.isArray(g.apps))D={...D,...g}}catch(e){}
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}};
const nuevoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let filtro='todas',busca='';
// Solo páginas web (y los enlaces de la lista de sugerencias)
function direccion(s){
  s=s.trim();if(CATALOGO.some(c=>c[1]===s))return s;
  if(!/^https?:\/\//i.test(s)){if(/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(s))return null;s='https://'+s}
  try{const u=new URL(s);return /^https?:$/.test(u.protocol)&&/^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname)?u.href:null}catch(e){return null}}
const normal=s=>s.toLowerCase().normalize('NFD').replace(/\p{Mn}+/gu,'').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
function ordenadas(){
  const a=[...D.apps],n=(x,y)=>x.nombre.localeCompare(y.nombre,I18N.idioma,{sensitivity:'base'});
  if(D.orden==='nombre')a.sort(n);else if(D.orden==='uso')a.sort((x,y)=>(y.usos||0)-(x.usos||0)||n(x,y));else if(D.orden==='nuevas')a.sort((x,y)=>y.fecha-x.fecha);
  return a}

// Grupos: cada app está en uno o en ninguno. Los propuestos se guardan con «#» y cambian con el idioma; los demás, con su nombre.
const PROPUESTOS=['#compras','#salud'];
// Un propuesto que ya no existe deja la app sin grupo
D.apps.forEach(a=>{if(a.grupo?.[0]==='#'&&!PROPUESTOS.includes(a.grupo))a.grupo=''});
const nomGrupo=g=>g[0]==='#'?T('g_'+g.slice(1)):g;
const usados=()=>[...new Set(D.apps.map(a=>a.grupo).filter(Boolean))].sort((x,y)=>nomGrupo(x).localeCompare(nomGrupo(y),I18N.idioma));
const todosGrupos=()=>[...PROPUESTOS,...usados().filter(g=>!PROPUESTOS.includes(g))];
// Si ya hay un grupo con ese nombre, se usa ese
const grupoDe=s=>{s=s.replace(/^[#\s]+/,'').trim();return s&&(todosGrupos().find(g=>normal(nomGrupo(g))===normal(s))||s)};
const enFiltro=a=>filtro==='todas'||(filtro==='favoritas'?a.fav:a.grupo===filtro.slice(2));

// ---- PIEZAS ----
function el(tag,props={},...hijos){
  const e=document.createElement(tag);
  for(const k in props){const v=props[k];if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==undefined&&v!==false)e.setAttribute(k,v===true?'':v)}
  e.append(...hijos.filter(h=>h!=null));return e}
const cubo=(a,cl='')=>el('span',{class:'cubo '+cl,style:'--c:'+(COLORES[a.color]||COLORES[0]),'aria-hidden':'true'},[...a.nombre.trim()][0]?.toUpperCase()||'');
const abre=a=>()=>{a.usos=(a.usos||0)+1;guarda()};
const enlace=(a,...h)=>el('a',{href:a.url,target:/^http/.test(a.url)?'_blank':undefined,rel:'noopener',onclick:abre(a)},...h);
const bot=(k,cl,fn,d)=>el('button',{class:'bot '+cl,type:'button',onclick:fn},d?el('span',{html:dib(d),style:'display:flex'}):null,T(k));
let reloj=0;
function aviso(texto,accion,fn){
  clearTimeout(reloj);$('aviso').replaceChildren(el('span',{},texto),...(accion?[el('button',{type:'button',onclick(){$('aviso').replaceChildren();fn()}},accion)]:[]));
  reloj=setTimeout(()=>$('aviso').replaceChildren(),accion?8000:3500)}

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

// ---- PANTALLA PRINCIPAL ----
function pinta(){
  if(filtro.startsWith('g:')&&!usados().includes(filtro.slice(2)))filtro='todas';
  const hay=D.apps.length>0,fav=ordenadas().filter(a=>a.fav);
  $('conApps').hidden=!hay;
  $('acceso').hidden=!fav.length||!!busca||filtro!=='todas';
  $('tira').replaceChildren(...fav.map(a=>{const e=enlace(a,cubo(a),el('span',{class:'nom'},a.nombre));e.dataset.id=a.id;return e}));
  $('fichas').replaceChildren(...[['todas',T('todas')],['favoritas',T('favoritas')],...usados().map(g=>['g:'+g,nomGrupo(g)])].map(([f,n])=>
    el('button',{class:'ficha',type:'button','data-filtro':f,'aria-pressed':String(f===filtro),onclick(){filtro=f;pinta();[...$('fichas').children].find(b=>b.dataset.filtro===f)?.focus({preventScroll:true})}},n)),
    el('button',{class:'ficha nueva',type:'button',onclick:grupos},el('span',{html:dib('mas'),style:'display:flex'}),T('grupos')));
  const cuadros=D.vista==='cuadros';
  $('vista').innerHTML=dib(cuadros?'lista':'cuadros');$('vista').setAttribute('aria-label',T(cuadros?'verLista':'verCuadros'));
  $('orden').setAttribute('aria-label',`${T('ordenar')}: ${T(ORDENES.find(o=>o[0]===D.orden)[1])}`);$('lista').className=cuadros?'cuadros':'';
  const q=normal(busca),ver=ordenadas().filter(a=>enFiltro(a)&&(!q||normal(a.nombre).includes(q)));
  $('lista').replaceChildren(...ver.map(a=>el('li',{'data-id':a.id},enlace(a,cubo(a),el('span',{class:'nom'},a.nombre),cuadros&&a.grupo?el('span',{class:'marca'},nomGrupo(a.grupo)):null),
    el('button',{class:'lis',type:'button','aria-pressed':String(!!a.fav),'aria-label':T(a.fav?'favQuita':'favPon',{n:a.nombre}),html:dib('estrella'),onclick(){a.fav=!a.fav;guarda();pinta()}}),
    el('button',{class:'lis',type:'button','aria-label':T('opciones',{n:a.nombre}),html:dib('puntos'),onclick:()=>opciones(a)}))));
  $('pista').hidden=!!D.movida||ver.length<2;
  $('vacio').hidden=ver.length>0;$('verTodas').hidden=!hay;
  const k=!hay?['vacioT','vacioP']:q?['nadaT','nadaP']:['favoritas','nadaF'];
  $('vacioT').textContent=T(k[0]);$('vacioP').textContent=T(k[1])}
function tictac(){
  const d=new Date(),h=d.getHours(),l=I18N.idioma==='es'?'es-ES':'en-GB';
  $('saludo').textContent=T(h>=6&&h<14?'dias':h>=14&&h<21?'tardes':'noches');
  const f=d.toLocaleDateString(l,{weekday:'long',day:'numeric',month:'long'});$('fecha').textContent=f[0].toUpperCase()+f.slice(1);
  $('hora').textContent=d.toLocaleTimeString(l,{hour:'2-digit',minute:'2-digit'})}

// ---- PANTALLAS QUE SE ABREN ENCIMA ----
const hoja=$('hoja');let alCerrar=null;
function abreHoja(titulo,...cuerpo){
  $('hojaC').replaceChildren(el('div',{class:'arriba'},el('h2',{id:'hojaT',tabindex:'-1'},titulo),el('button',{class:'red',type:'button','aria-label':T('cerrar'),html:dib('cierra'),onclick:()=>hoja.close()})),
    el('div',{class:'cuerpo'},...cuerpo),document.querySelector('footer').cloneNode(true));
  if(!hoja.open){hoja.showModal();document.body.style.overflow='hidden'}
  hoja.scrollTop=0;$('hojaT').focus({preventScroll:true})}
hoja.addEventListener('close',()=>{document.body.style.overflow='';$('hojaC').replaceChildren();if(alCerrar){alCerrar();alCerrar=null}pinta()});

function formulario(a,alGuardar){
  const nom=el('input',{type:'text',maxlength:'40',autocomplete:'off'}),dir=el('input',{type:'text',inputmode:'url',autocapitalize:'none',autocorrect:'off',spellcheck:'false',autocomplete:'off',placeholder:T('direccionEj')}),err=el('div',{class:'error',role:'alert'});
  nom.value=a?a.nombre:'';dir.value=a?a.url:'';
  const color=a?a.color:D.apps.length%COLORES.length;
  return el('form',{class:'cuerpo',style:'margin:0',novalidate:true,onsubmit(e){e.preventDefault();
      const n=nom.value.trim(),u=direccion(dir.value);
      if(!n){err.textContent=T('errNombre');nom.focus();return}
      if(!u){err.textContent=T('errDir');dir.focus();return}
      alGuardar({nombre:n,url:u,color:+e.target.elements.color.value})}},
    el('label',{},T('nombre'),nom),el('label',{},T('direccion'),dir),
    el('fieldset',{},el('legend',{},T('color')),el('div',{class:'colores'},...COLORES.map((c,i)=>el('label',{},el('input',{type:'radio',name:'color',value:i,checked:i===color,'aria-label':T('color')+' '+(i+1)}),el('span',{class:'cubo',style:'--c:'+c}))))),
    err,el('button',{class:'bot azul',type:'submit'},T('guardar')))}
const mete=o=>{D.apps.push({id:nuevoId(),fecha:Date.now(),usos:0,fav:false,...o});guarda()};

function anadir(){
  const boton=c=>{const b=el('button',{type:'button',onclick(){
      const i=D.apps.findIndex(a=>a.url===c[1]);if(i<0)mete({nombre:c[0],url:c[1],color:c[2]});else{D.apps.splice(i,1);guarda()}pon()}});
    const pon=()=>{const si=D.apps.some(a=>a.url===c[1]);b.setAttribute('aria-pressed',si);b.replaceChildren(cubo({nombre:c[0],color:c[2]}),el('span',{},c[0]),si?el('small',{},T('puesta')):'',el('span',{html:dib(si?'bien':'mas'),style:'display:flex'}))};
    pon();return el('li',{},b)};
  abreHoja(T('anadir'),el('p',{},T('otraP')),bot('otra','',otra,'mas'),el('p',{},T('anadirP')),el('ul',{class:'catalogo'},...CATALOGO.map(boton)),bot('listo','azul',()=>hoja.close()))}
function otra(){abreHoja(T('otra'),formulario(null,o=>{mete(o);hoja.close();aviso(T('guardada',{n:o.nombre}))}))}

// Grupos: lista de grupos > apps de ese grupo. También se elige desde las opciones de cada app.
function nuevoGrupo(fn){
  const i=el('input',{type:'text',maxlength:'24',autocomplete:'off'});
  return el('form',{class:'cuerpo',style:'margin:0',novalidate:true,onsubmit(e){e.preventDefault();const g=grupoDe(i.value);if(g)fn(g);else i.focus()}},
    el('h2',{},T('gNuevo')),el('label',{},T('gNombre'),i),el('button',{class:'bot',type:'submit'},T('gCrear')))}
const fila=(cub,nombre,si,nota,fn)=>el('li',{},el('button',{type:'button','aria-pressed':String(si),onclick:fn},cub,el('span',{},nombre),nota?el('small',{},nota):'',el('span',{html:dib(si?'bien':'mas'),style:'display:flex'})));
const cuboGrupo=g=>cubo({nombre:nomGrupo(g),color:todosGrupos().indexOf(g)%COLORES.length});
function grupos(){
  abreHoja(T('grupos'),el('p',{},T('gElige')),el('ul',{class:'catalogo'},...todosGrupos().map(g=>{const n=D.apps.filter(a=>a.grupo===g).length;return fila(cuboGrupo(g),nomGrupo(g),n>0,n?String(n):'',()=>appsDe(g))})),nuevoGrupo(appsDe))}
function appsDe(g){
  const ul=el('ul',{class:'catalogo'}),pon=foco=>{ul.replaceChildren(...ordenadas().map((a,i)=>fila(cubo(a),a.nombre,a.grupo===g,a.grupo===g?T('gEsta'):a.grupo?nomGrupo(a.grupo):'',()=>{a.grupo=a.grupo===g?'':g;guarda();pon(i)})));
    if(foco!==undefined)ul.children[foco].firstChild.focus({preventScroll:true})};
  pon();abreHoja(nomGrupo(g),el('p',{},T('gApps')),ul,bot('listo','azul',()=>{if(usados().includes(g))filtro='g:'+g;hoja.close()}))}
function grupoPara(a){
  const pon=g=>{a.grupo=g;guarda();opciones(a)};
  abreHoja(a.nombre,el('p',{},T('gDonde')),el('ul',{class:'catalogo'},...todosGrupos().map(g=>fila(cuboGrupo(g),nomGrupo(g),a.grupo===g,'',()=>pon(g)))),bot('gNinguno','',()=>pon('')),nuevoGrupo(pon))}

function opciones(a){
  const mueve=p=>()=>{const l=ordenadas(),i=l.indexOf(a),j=i+p;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];D.apps=l;D.orden='mio';guarda();opciones(a)};
  const l=ordenadas(),i=l.indexOf(a),antes=bot('subir','',mueve(-1)),despues=bot('bajar','',mueve(1));antes.disabled=i===0;despues.disabled=i===l.length-1;
  [antes,despues].forEach(b=>b.disabled&&(b.style.opacity=.45));
  const ab=enlace(a,T('abrir'));ab.className='bot azul';
  abreHoja(a.nombre,cubo(a,'grande'),ab,
    bot('caract','',()=>caracteristicas(a)),
    bot('editar','',()=>abreHoja(T('editar'),formulario(a,o=>{Object.assign(a,o);guarda();hoja.close();aviso(T('guardada',{n:a.nombre}))}))),
    el('button',{class:'bot',type:'button',onclick:()=>grupoPara(a)},`${T('grupo')}: ${a.grupo?nomGrupo(a.grupo):T('gNinguno')}`),
    el('p',{class:'centro',style:'font-size:20px'},`${T('oMio')}: ${i+1} / ${l.length}`),el('div',{class:'dos'},antes,despues),
    /^http/.test(a.url)?bot('compartir','',()=>{if(navigator.share)navigator.share({title:a.nombre,url:a.url}).catch(()=>{});
      else navigator.clipboard?.writeText(a.url).then(()=>{hoja.close();aviso(T('copiado'))},()=>{})}):null,
    bot('quitar','rojo',()=>{const p=D.apps.indexOf(a);D.apps.splice(p,1);guarda();hoja.close();aviso(T('quitada',{n:a.nombre}),T('deshacer'),()=>{D.apps.splice(p,0,a);guarda();pinta()})}),
    el('p',{class:'centro',style:'font-size:18px;font-weight:400'},T('quitarP')))}

// Características: ver, actualizar o desinstalar la app. Una web no puede abrir los ajustes de otra app (Android solo deja a Chrome abrir
// lo marcado como BROWSABLE, y esa pantalla no lo está): se abre su ficha de Google Play, que lleva «Desinstalar», y se dan los pasos de Ajustes.
const APPLE=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function caracteristicas(a){
  const id=CATALOGO.find(c=>c[1]===a.url)?.[3],propia=/^https:\/\/([^/]+\.)?greenleafdgn\.com\//.test(a.url);
  const web='https://play.google.com/store/'+(id?'apps/details?id='+id:'search?c=apps&q='+encodeURIComponent(a.nombre));
  const href=id&&/Android/i.test(navigator.userAgent)?`intent://details?id=${id}#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=${encodeURIComponent(web)};end`:web;
  const pasos=(...k)=>el('ol',{class:'pasos'},...k.map(x=>el('li',{},T(x,{n:a.nombre}))));
  abreHoja(T('caract'),el('div',{class:'quien'},cubo(a),el('strong',{},a.nombre)),
    ...(APPLE?[el('h2',{},T('cDesins')),pasos('cI1','cI2','cI3')]
      :[...(propia?[]:[el('a',{class:'bot azul',href,target:href===web?'_blank':undefined,rel:'noopener'},T(id?'cPlay':'cBusca')),el('p',{},T(id?'cPlayP':'cBuscaP'))]),
        el('h2',{},T('cAjustes')),pasos('cA1','cA2','cA3','cA4'),el('p',{},T('cAjustesP'))]),
    bot('volver','',()=>opciones(a)))}

function ajustes(){
  const ins=el('button',{type:'button'});
  // La ventana de instalar va en la página: antes se cierra esta
  ins.addEventListener('click',()=>hoja.close());INSTALAR.boton(ins);
  abreHoja(T('ajustes'),ins,el('h2',{},T('idioma')),bot('idiomaOtro','',()=>{I18N.cambia();ajustes()}),el('p',{},T('queEs')))}

// ---- VOZ: misma forma de buscar que la app Android (quita «abre», «por favor»...) ----
const RELLENO=new Set('abre abrir abreme ejecuta ejecutar lanza lanzar inicia iniciar arranca pon poner open launch start the please la el los las aplicacion app aplicaciones de por favor'.split(' '));
function limpia(s){const p=normal(s).split(' ').filter(Boolean);while(p.length&&RELLENO.has(p[0]))p.shift();while(p.length&&RELLENO.has(p[p.length-1]))p.pop();return p.join(' ')}
function puntos(n,q){if(n===q)return 100;if(n.startsWith(q)||q.startsWith(n))return 85;if(n.includes(q))return 70;const s=new Set(n.split(' '));return q.split(' ').every(p=>s.has(p))?60:0}
function encuentra(dichos){
  let varias=[];
  for(const d of dichos){const q=limpia(d);if(!q)continue;
    const l=D.apps.map(a=>[a,puntos(normal(a.nombre),q)]).filter(x=>x[1]>0);if(!l.length)continue;
    const m=Math.max(...l.map(x=>x[1])),b=l.filter(x=>x[1]===m).map(x=>x[0]);if(b.length===1)return b;if(!varias.length)varias=b}
  return varias}
function voz(){
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){aviso(T('vozNo'));return}
  const r=new R(),o=el('div',{class:'oye va',html:dib('micro')}),m=el('p',{class:'centro',role:'status'},T('vozOigo')),res=el('div',{class:'cuerpo',style:'margin:0'});
  r.lang=I18N.idioma==='es'?'es-ES':'en-GB';r.maxAlternatives=5;r.interimResults=false;
  let hecho=false;
  const fin=(texto,apps=[])=>{hecho=true;o.classList.remove('va');m.textContent=texto;
    res.replaceChildren(...apps.map(a=>{const e=enlace(a,cubo(a),`${T('abrir')} ${a.nombre}`);e.className='bot azul';e.addEventListener('click',()=>setTimeout(()=>hoja.close(),300));return e}),bot('vozOtra','',voz,'micro'))};
  r.onresult=e=>{const d=[...e.results[0]].map(x=>x.transcript),a=encuentra(d);fin(a.length?T(a.length>1?'vozVarias':'vozUna'):T('vozFalta',{n:d[0]}),a)};
  r.onerror=e=>{if(!hecho&&e.error!=='aborted')fin(T(/not-allowed|service/.test(e.error)?'vozPermiso':'vozNada'))};
  r.onend=()=>{if(!hecho&&hoja.open)fin(T('vozNada'))};
  if(alCerrar)alCerrar();
  alCerrar=()=>{hecho=true;r.abort()};
  abreHoja(T('vozP'),o,m,res);
  try{r.start()}catch(e){fin(T('vozNada'))}}

// ---- MOVER CON EL DEDO: se deja el dedo sobre una casilla, se levanta y se arrastra (con ratón, basta arrastrar). Al soltar queda en «Mi orden» ----
(function(){
  const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)');
  let c=null,espera=0; // c: casilla que se está tocando {e,caja,x,y,x0,y0,dx,dy,va,antes}
  function empieza(){
    const r=c.e.getBoundingClientRect();c.va=true;c.dx=c.x-r.left;c.dy=c.y-r.top;c.antes=orden();
    cierraMenu();c.e.classList.add('lleva');raiz.classList.add('moviendo');navigator.vibrate?.(20);coloca();requestAnimationFrame(desliza)}
  const orden=()=>[...c.caja.children].map(h=>h.dataset.id);
  function coloca(){
    const {e,caja,x,y}=c;
    const otra=[...caja.children].find(h=>{if(h===e||h.getAnimations().length)return false;const r=h.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom});
    if(otra){
      const l=[...caja.children],sitios=l.map(h=>h===e?null:h.getBoundingClientRect());
      if(l.indexOf(otra)>l.indexOf(e))otra.after(e);else otra.before(e);
      if(!quieto.matches)l.forEach((h,i)=>{if(h===e)return;const r=h.getBoundingClientRect(),s=sitios[i];if(r.left!==s.left||r.top!==s.top)h.animate([{transform:`translate(${s.left-r.left}px,${s.top-r.top}px)`},{transform:'none'}],{duration:170,easing:'ease-out'})})}
    e.style.transform='none';const b=e.getBoundingClientRect();e.style.transform=`translate(${x-c.dx-b.left}px,${y-c.dy-b.top}px) scale(1.05)`}
  // Cerca de los bordes, la pantalla (o la tira de acceso rápido) se desliza sola
  function desliza(){
    if(!c?.va)return;
    const lado=c.caja.id==='tira',p=lado?c.x:c.y,r=$('anadir').getBoundingClientRect(),fin=lado?innerWidth-40:Math.min(innerHeight,r.top)-30,ini=lado?40:70;
    const v=p<ini?-Math.min(14,(ini-p)/4+2):p>fin?Math.min(14,(p-fin)/4+2):0;
    if(v){if(lado)c.caja.scrollLeft+=v;else scrollBy(0,v);coloca()}
    requestAnimationFrame(desliza)}
  function acaba(vale){
    clearTimeout(espera);if(!c)return;
    const {e,va,antes}=c,ids=va&&orden();c=null;if(!va)return;
    e.classList.remove('lleva');e.style.transform='';setTimeout(()=>raiz.classList.remove('moviendo'),300);
    if(!vale||ids.join()===antes.join())return pinta();
    // Las que se ven cambian entre sí sus sitios; las que no se ven se quedan donde estaban
    const previo={apps:D.apps,orden:D.orden,movida:D.movida},ver=new Set(ids),cola=ids.map(i=>D.apps.find(a=>a.id===i));
    D.apps=ordenadas().map(a=>ver.has(a.id)?cola.shift():a);D.orden='mio';D.movida=true;guarda();pinta();
    aviso(T('movida'),T('deshacer'),()=>{Object.assign(D,previo);guarda();pinta()})}
  for(const caja of [$('lista'),$('tira')]){
    caja.addEventListener('pointerdown',ev=>{
      if(c||!ev.isPrimary||ev.button)return;const e=ev.target.closest('[data-id]');if(!e||caja.children.length<2)return;
      c={e,caja,id:ev.pointerId,raton:ev.pointerType==='mouse',x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,va:false};
      if(!c.raton)espera=setTimeout(()=>c&&empieza(),380)});
    // Mientras se lleva una casilla, el dedo no desliza la página
    caja.addEventListener('touchmove',ev=>{if(c?.va)ev.preventDefault()},{passive:false});
    caja.addEventListener('contextmenu',ev=>{if(c&&!c.raton)ev.preventDefault()});
    caja.addEventListener('dragstart',ev=>ev.preventDefault())}
  addEventListener('pointermove',ev=>{
    if(!c||ev.pointerId!==c.id)return;c.x=ev.clientX;c.y=ev.clientY;
    if(c.va)return coloca();
    if(Math.hypot(c.x-c.x0,c.y-c.y0)>10){if(c.raton)empieza();else{clearTimeout(espera);c=null}}});
  addEventListener('pointerup',ev=>{if(c&&ev.pointerId===c.id)acaba(true)});
  addEventListener('pointercancel',ev=>{if(c&&ev.pointerId===c.id)acaba(false)});
  // Soltar una casilla no la abre
  addEventListener('click',ev=>{if(raiz.classList.contains('moviendo')&&ev.target.closest('#lista,#tira')){ev.preventDefault();ev.stopPropagation()}},true);
})();

// ---- ARRANQUE ----
$('buscar').addEventListener('input',e=>{busca=e.target.value;pinta()});
$('vista').addEventListener('click',()=>{D.vista=D.vista==='lista'?'cuadros':'lista';guarda();pinta()});
$('verTodas').addEventListener('click',()=>{filtro='todas';busca=$('buscar').value='';pinta()});
$('anadir').addEventListener('click',anadir);$('ajustes').addEventListener('click',ajustes);$('voz').addEventListener('click',voz);
I18N.alCambiar(()=>{tictac();pinta()});
I18N.aplica();tictac();setInterval(tictac,1000);pinta();
INSTALAR.boton($('instalar'));INSTALAR.alEntrar();
navigator.storage?.persist?.().catch(()=>{});
})();
