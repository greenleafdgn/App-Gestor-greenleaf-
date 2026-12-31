// INSTALAR LA APP (partida: colores.greenleafdgn.com/instalar.js): botón «Instalar en mi tablet» con pasos dibujados y aviso cuando el enlace
// se abre dentro de Instagram, Facebook, TikTok u otra app (desde ahí no se puede instalar).
// - Android: si el navegador ofrece la instalación (beforeinstallprompt) se usa; si no, pasos dibujados de Chrome.
// - iPad/iPhone: Apple no deja instalar con un botón; siempre pasos dibujados (Compartir > Añadir a pantalla de inicio).
// - Ordenador: la dirección para abrirla en la tablet y los pasos de los dos tipos de tablet.
// Uso: INSTALAR.boton(elemento) prepara un botón (se oculta si la app ya está instalada); INSTALAR.alEntrar() en la presentación.
// Los textos están en i18n.js (claves ins...). «|» en una clave = salto de línea dentro del dibujo.
(function(){
// La dirección en la que está abierta: la de GitHub mientras el dominio no esté activado (Julio, 31-12-2026); fuera de esas dos (simulador), la del dominio
const WEB=/(^|\.)(greenleafdgn\.com|github\.io)$/.test(location.hostname)?(location.host+location.pathname.replace(/index\.html$/,'')).replace(/\/$/,''):'gestal.greenleafdgn.com',URL_APP='https://'+WEB+'/';
const T=(k,v)=>I18N.t(k,v),ua=navigator.userAgent;
const android=/Android/i.test(ua),ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const movil=/iPhone|iPod/.test(ua)||(android&&Math.min(screen.width,screen.height)<600);
const instalada=()=>navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia('(display-mode:'+m+')').matches);
// Navegadores de dentro de otras apps: por su nombre, o porque son una ventana web incrustada («wv» en Android, sin «Safari/» en Apple)
const DENTRO=/Instagram|FBAN|FBAV|FB_IAB|IABMV|musical_ly|Bytedance|TikTok|Barcelona|Snapchat|Pinterest|LinkedInApp|WAiOS|WA4A/i;
const dentroDeApp=!instalada()&&[DENTRO.test(ua),android&&/; wv\)/.test(ua),ios&&!/Safari\//.test(ua)].some(Boolean);
const chrome=android&&/Chrome\//.test(ua)&&!/SamsungBrowser|EdgA|OPR|Firefox|DuckDuckGo|; wv\)/.test(ua);
const INTENT='intent://'+WEB+'/?instalar=1#Intent;scheme=https;package=com.android.chrome;end';

const css=`#insV{position:fixed;inset:0;z-index:30;display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;color:var(--sobre);text-align:center;
  font:700 21px/1.35 var(--letra);background:var(--fondo)}
#insV.show{display:flex}
#insV .den{margin:auto;width:100%;max-width:1060px;padding:max(22px,env(safe-area-inset-top)) 20px max(8px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:16px}
#insV h2{margin:0;font-size:clamp(27px,4.6vmin,38px);line-height:1.15;text-wrap:balance;outline:0}
#insV p:not(.credit){margin:0;max-width:34em;text-wrap:balance}
#insV ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;width:100%}
#insV li{position:relative;color:var(--tinta);border:1px solid #aeb9c5;border-radius:22px;padding:16px 14px;background:#f8fafb;box-shadow:0 4px 14px rgba(31,41,51,.14);display:flex;flex-direction:column;align-items:center;gap:12px}
#insV li svg{width:100%;max-width:215px;height:auto;flex:none}
#insV li small{display:block;margin-top:6px;font-size:18px;font-weight:500;color:var(--gris)}
#insV .num{position:absolute;left:10px;top:10px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--azul);color:var(--enazul);font-size:24px;line-height:1}
@media(max-width:700px){#insV ol{grid-template-columns:1fr}}
@media(max-width:350px){#insV li svg{max-width:172px}}
@media(orientation:portrait) and (min-width:560px){#insV ol{grid-template-columns:1fr}#insV li{flex-direction:row;text-align:left;padding:14px 20px 14px 64px;gap:24px}#insV li svg{width:230px}}
#insV .fila{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
#insV .dir{font-size:24px;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}
#insV .fin{display:flex;align-items:center;justify-content:center;gap:14px;text-align:left}
#insV .fin img{width:62px;height:62px;border-radius:15px;box-shadow:0 2px 6px rgba(31,41,51,.35);flex:none}
#insV .ok:empty{display:none}
.insB{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:58px;padding:8px 26px;border-radius:999px;cursor:pointer;text-decoration:none;
  font:700 21px/1.15 var(--letra);color:var(--tinta);border:1px solid #7f8d9b;background:linear-gradient(#fff,#d5dde5);
  box-shadow:0 2px 6px rgba(31,41,51,.25),inset 0 1px 0 #fff;-webkit-tap-highlight-color:transparent}
.insB.gr{min-height:70px;font-size:24px;padding:8px 34px;color:var(--enazul);border-color:#dbe6f3;background:linear-gradient(var(--azul1),var(--azul));box-shadow:0 4px 12px rgba(31,41,51,.4),inset 0 1px 0 rgba(255,255,255,.45)}
.insB:active{transform:scale(.97)}
.insB:focus-visible{outline:4px solid #ffc94d;outline-offset:4px}
.insB[hidden]{display:none}
.insB[aria-pressed=false]{opacity:.6}
.insB svg{width:28px;height:28px;flex:none}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// ---- DIBUJOS (200 x 130): azul acero sobre claro; lo que hay que tocar va en dorado, como los cubos ----
const ORO='#c77700',TINTA='#1f2933';
const FLECHA=`<path d="M12 15V4M8 7.5 12 3.5l4 4M8 11H6v9.5h12V11h-2" fill="none" stroke="${TINTA}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg=d=>`<svg viewBox="0 0 200 130" aria-hidden="true" font-weight="700">${d}</svg>`;
const texto=(s,x,y,t=14,c=TINTA,a='start')=>s.split('|').map((l,i,L)=>`<text x="${x}" y="${y+(i-(L.length-1)/2)*(t+1)+t*.35}" font-size="${t}" fill="${c}" text-anchor="${a}">${l}</text>`).join('');
const aro=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,190,60,.3)" stroke="${ORO}" stroke-width="4"/>`;
const puntos=(x,y,v)=>[-7,0,7].map(d=>`<circle cx="${x+(v?0:d)}" cy="${y+(v?d:0)}" r="2.8" fill="${TINTA}"/>`).join('');
const pantalla=d=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#e3eaf1" stroke="${TINTA}" stroke-width="3"/>
  <rect x="22" y="22" width="106" height="20" rx="10" fill="#fff"/><text x="75" y="36" font-size="11" fill="${TINTA}" text-anchor="middle">gestal</text>
  <rect x="50" y="62" width="100" height="46" rx="8" fill="#c5d0db"/>${d}`);
const compartir=(x,y,e)=>`<g transform="translate(${x-12*e} ${y-12*e}) scale(${e})">${FLECHA}</g>`;
const menu=(t,icono)=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#e3eaf1" stroke="${TINTA}" stroke-width="3"/>
  <rect x="24" y="18" width="90" height="8" rx="4" fill="#b4c0cc"/><rect x="24" y="106" width="110" height="8" rx="4" fill="#b4c0cc"/>
  <rect x="16" y="37" width="168" height="56" rx="12" fill="rgba(255,190,60,.3)" stroke="${ORO}" stroke-width="4"/>${icono}${texto(t,56,65,14)}`);
const MAS=`<g fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"><rect x="27" y="54" width="22" height="22" rx="5"/><path d="M38 60v10M33 65h10"/></g>`;
const MUNDO=`<g fill="none" stroke="${TINTA}" stroke-width="2.4"><circle cx="38" cy="65" r="11"/><ellipse cx="38" cy="65" rx="5" ry="11"/><path d="M27 65h22"/></g>`;
const ventana=(b)=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#e3eaf1" stroke="${TINTA}" stroke-width="3"/>
  <image href="iconos/icono-192.png" x="24" y="20" width="38" height="38"/><rect x="24" y="20" width="38" height="38" rx="6" fill="none" stroke="${TINTA}" stroke-width="2"/>${texto(T('appNombre'),74,39,18)}
  <rect x="66" y="74" width="112" height="36" rx="18" fill="rgba(255,190,60,.3)" stroke="${ORO}" stroke-width="4"/>${texto(b,122,92,17,TINTA,'middle')}`);
const paso=(n,dib,t,nota)=>`<li><span class="num">${n}</span>${dib}<div>${T(t)}${nota?`<small>${T(nota)}</small>`:''}</div></li>`;
const PASOS={
  android:()=>paso(1,pantalla(aro(165,32,16)+puntos(165,32,1)),'insA1')+paso(2,menu(T('insDibMas'),MAS),'insA2','insA2n')+paso(3,ventana(T('insDibInstalar')),'insA3'),
  ipad:()=>paso(1,pantalla(aro(165,32,17)+compartir(165,31,1)),movil?'insP1m':'insP1',movil?'insP1mn':'')+paso(2,menu(T('insDibMasI'),MAS),'insP2','insP2n')+paso(3,ventana(T('insDibAnadir')),'insP3','insP3n'),
  // Dentro de otra app: el menú de los tres puntos cambia de sitio según la app, por eso se dibujan los puntos grandes y no un lugar
  app:()=>paso(1,svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#e3eaf1" stroke="${TINTA}" stroke-width="3"/>`+aro(58,65,36)+`<g transform="translate(58 65) scale(2)">${puntos(0,0,0)}</g>`+aro(146,65,36)+`<g transform="translate(146 65) scale(2)">${puntos(0,0,1)}</g>`),'insD1','insD1n')
    +paso(2,menu(T('insDibNavegador'),MUNDO),'insD2','insD2n')
    +paso(3,svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#e3eaf1" stroke="${TINTA}" stroke-width="3"/><rect x="22" y="37" width="156" height="56" rx="28" fill="rgba(255,190,60,.3)" stroke="${ORO}" stroke-width="4"/>${texto(T(movil?'insDibBotonM':'insDibBoton'),100,65,16,TINTA,'middle')}`),'insD3')
};

// ---- VENTANA ----
let V=null,cual='',oferta=null,antes=null,pestana='android';
const NAV=()=>android?'Chrome':'Safari';
const boton=(id,k,cl='',v)=>`<button class="insB ${cl}" type="button" data-i="${id}">${T(k,v)}</button>`;
const final=()=>`<div class="fin"><img src="iconos/icono-192.png" alt=""><span>${T(movil?'insFinM':'insFin')}</span></div>`;
const titulo=k=>`<h2 id="insT" tabindex="-1">${T(k,{n:NAV()})}</h2>`;
const copiar=()=>`<div class="dir">${WEB}</div><div class="ok" role="status"></div>`;
function contenido(){
  if(cual==='app')return titulo('insAppT')+`<p>${T('insAppP')}</p>`
    +(android?`<div class="fila"><a class="insB gr" href="${INTENT}">${T('insAbrirChrome')}</a></div><p>${T('insSiNo')}</p>`:'')
    +`<ol>${PASOS.app()}</ol><p>${T('insCopiaP',{n:NAV()})}</p>${copiar()}<div class="fila">${boton('copia','insCopiar')}${boton('cierra','insSeguir')}</div>`;
  if(cual==='pc')return titulo('insPcT')+`<p>${T('insPcP')}</p>${copiar()}<div class="fila">${boton('copia','insCopiar')}</div>
    <div class="fila"><button class="insB" type="button" data-p="android" aria-pressed="${pestana==='android'}">Android</button><button class="insB" type="button" data-p="ipad" aria-pressed="${pestana==='ipad'}">iPad</button></div>
    <ol>${PASOS[pestana]()}</ol><div class="fila">${boton('cierra','volver')}</div>`;
  const T0=titulo(movil?'insBotonM':'insBoton');
  if(cual==='oferta')return T0+`<p>${T('insOfertaP')}</p><div class="fila">${boton('instala','insDibInstalar','gr')}</div>${final()}<div class="fila">${boton('cierra','insAhoraNo')}</div>`;
  return T0+(cual==='android'&&!chrome?`<p>${T('insOtroP')}</p><div class="fila"><a class="insB gr" href="${INTENT}">${T('insAbrirChrome')}</a></div>`:'')
    +`<ol>${PASOS[cual]()}</ol>${final()}<div class="fila">${boton('cierra','entendido')}</div>`}
function pinta(){V.innerHTML=`<div class="den">${contenido()}${document.querySelector('footer .credit').outerHTML}</div>`}
function abre(c){
  if(!V){V=document.createElement('div');V.id='insV';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-labelledby','insT');document.body.appendChild(V);V.addEventListener('click',toca);
    addEventListener('keydown',e=>{if(e.key==='Escape')cierra()})}
  cual=c;antes=document.activeElement;pinta();V.classList.add('show');document.body.style.overflow='hidden';V.scrollTop=0;V.querySelector('h2').focus({preventScroll:true})}
function cierra(){if(!V||!V.classList.contains('show'))return;V.classList.remove('show');document.body.style.overflow='';if(cual==='app')try{sessionStorage.setItem('gestal-aviso-app','1')}catch(e){}
  antes&&antes.focus&&antes.focus({preventScroll:true})}
function toca(e){e.stopPropagation();const b=e.target.closest('[data-i],[data-p]');if(!b)return;
  if(b.dataset.p){const y=V.scrollTop;pestana=b.dataset.p;pinta();V.scrollTop=y;V.querySelector(`[data-p=${pestana}]`).focus({preventScroll:true});return}
  ({copia,cierra,instala})[b.dataset.i]()}
function copia(){
  const di=ok=>{const o=V.querySelector('.ok');o.textContent=T(ok?'insCopiado':'insNoCopiado',{n:cual==='pc'?'Chrome / Safari':NAV()});o.scrollIntoView({block:'center'})};
  // forma antigua: funciona en los navegadores de dentro de otras apps que no dejan usar el portapapeles moderno
  const vieja=()=>{const t=document.createElement('textarea');t.value=URL_APP;t.readOnly=true;t.style.cssText='position:fixed;left:0;top:0;opacity:0';V.appendChild(t);t.select();t.setSelectionRange(0,99);let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(URL_APP).then(()=>di(true),()=>di(vieja()));else di(vieja())}
// Ventana de instalación del propio navegador (solo vale una vez por oferta)
function instala(){if(!oferta){abre('android');return}
  const o=oferta;oferta=null;o.prompt();o.userChoice.then(r=>{if(r.outcome==='accepted')cierra();else if(V&&V.classList.contains('show')&&cual==='oferta')cierra()}).catch(()=>abre('android'))}
const botones=[];
// El texto va en una línea en todos los idiomas: si no cabe, un poco más pequeño, para no tocar el borde del botón
const cabe=b=>{const s=b.querySelector('span');if(!s||!b.clientWidth)return;b.style.fontSize='';s.style.whiteSpace='nowrap';
  const c=getComputedStyle(b),px=parseFloat(c.fontSize),sitio=b.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-(parseFloat(c.columnGap)||0)-b.querySelector('svg').getBoundingClientRect().width,w=s.getBoundingClientRect().width;
  if(w>sitio)b.style.fontSize=Math.max(14,Math.floor(px*sitio/w*2)/2)+'px'};
const mira=window.ResizeObserver&&new ResizeObserver(l=>l.forEach(e=>cabe(e.target)));
document.fonts?.addEventListener?.('loadingdone',()=>botones.forEach(cabe));
const ponBotones=()=>{const no=instalada();botones.forEach(b=>{b.hidden=no;const s=b.querySelector('span');if(s)s.textContent=T(movil?'insBotonM':'insBoton');cabe(b)})};
addEventListener('beforeinstallprompt',e=>{if(!android)return;e.preventDefault();oferta=e;if(V&&V.classList.contains('show')&&cual==='android')abre('oferta')});
addEventListener('appinstalled',()=>{oferta=null;cierra();botones.forEach(b=>b.hidden=true)});
I18N.alCambiar(()=>{ponBotones();if(V&&V.classList.contains('show'))pinta()});
window.INSTALAR={
  boton(b){b.classList.add('insB','gr');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5V14M7.5 10l4.5 4.5L16.5 10M4.5 17v3.5h15V17"/></svg><span></span>';
    botones.push(b);ponBotones();mira?.observe(b);
    b.addEventListener('click',e=>{e.stopPropagation();if(dentroDeApp)abre('app');else if(android&&oferta)instala();else abre(android?'android':ios?'ipad':'pc')})},
  // Al entrar: dentro de otra app sale el aviso (una vez por visita). La dirección lleva ?instalar=1 para que, al abrirla
  // en Chrome o Safari desde el menú de esa app, salgan directamente los pasos de instalar.
  alEntrar(){if(instalada())return;const q=new URLSearchParams(location.search).has('instalar'),pon=s=>{try{history.replaceState(null,'',location.pathname+s)}catch(e){}};
    if(dentroDeApp){pon('?instalar=1');let v=false;try{v=sessionStorage.getItem('gestal-aviso-app')==='1'}catch(e){}if(!v)abre('app');return}
    if(q){pon('');if(android||ios)abre(android?(oferta?'oferta':'android'):'ipad')}}
};
})();
