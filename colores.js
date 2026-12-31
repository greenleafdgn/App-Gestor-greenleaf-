// COLORES y LETRA que elige cada persona en Ajustes > Personalizar: fondo, botones, texto, gama de botones y estilo de texto. Se guardan en su dispositivo.
// Va en <head> para que la pantalla ya salga con ellos. Sin elegir nada, valen los de estilo.css.
// De cada color salen sus tonos, y se aclaran u oscurecen lo justo para que siempre se lea (contraste de 4,5 o más).
(function(){
const ESCRITO='#0b0b0d',CLAVE='gestal-tema',PARTES=['fondo','texto'],BLANCO='#ffffff',NEGRO='#000000',TINTA='#1f2933';
const SERIE={fondo:['#577ba9','#42648f','#2b4872'],metal:['#eef2f6','#c4d3e3','#a9bed4'],azul:['#3a3996','#2d2c86']};
// ESTILOS de fondo (Ajustes > Personalizar > Fondo): clave de i18n.js (es_…) y color; el primero es el de serie (Julio, 29-12-2026).
// Los dos grises desgastados llevan textura (desgastado.webp, un mosaico sin juntas) y, detrás del encabezado, la pintura más saltada
// (desconchado.webp), para que se note el cristal; el primero, además, los tres cubos del logo
// como manchas (manchas.webp) y otra rojiza detrás del botón de Ajustes (mancha-roja.webp); se reconocen por su color, que solo cambia en una cifra
const CUBOS='#bfc1c2',GASTADO='#bfc1c3',AZUL='#42648f',CREMA='#dcd6c9';
// Los dibujados (30-12-2026): una imagen de pantalla completa en fondos/. Se reconocen por su color, del que salen los tonos de lo que se escribe encima
const DIBUJOS=[['marfil','#ece4d5'],['azulgastado','#2f62a4'],['granategastado','#7f1d45'],['oro','#d9b25c'],['nochecubos','#242a34'],['hormigon','#b9b8b4'],['marmol','#f1efec'],['hojas','#e3dcc8'],['acuarela','#f0e6e4'],['seda','#4a2a70'],['luces','#141a3a'],['pared','#c5ced8']],DIBUJO=Object.fromEntries(DIBUJOS.map(([n,c])=>[c,n]));
// Las imágenes de Julio (30-12-2026), a pantalla completa; funcionan igual, y lo escrito encima lleva un halo (--halo) para que se lea caiga lo que caiga detrás
const FOTOS=[['cintas','#2f2d46'],['ondas','#5a4b8c'],['aros','#d3c8ba'],['sedacobre','#c69c7a'],['salar','#b7a9c4'],['pizarra','#26292e'],['dunas','#8f5535']],FOTO=Object.fromEntries(FOTOS.map(([n,c])=>[c,n]));
const ESTILOS=[['cubos',CUBOS],['gastado',GASTADO],...FOTOS,...DIBUJOS,['plata','#d3d7dc'],['perla','#f0eeea'],['crema',CREMA],['melocoton','#f0d3b8'],['rosa','#ecd0d0'],['lavanda','#d9d2ea'],['celeste','#c6dcec'],['agua','#c8e0d4'],['azul',AZUL],['noche','#1d2440'],['bosque','#1f4033'],['ciruela','#4c1d36']]; // los de un solo color, al final (Julio, 30-12-2026)
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mezcla=(a,b,n)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*n).toString(16).padStart(2,'0')).join('')};
const luz=h=>{const [r,g,b]=rgb(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contraste=(a,b)=>{const [x,y]=[luz(a),luz(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const peor=(c,tonos)=>Math.min(...tonos.map(t=>contraste(c,t)));
// Acerca un color al blanco o al negro hasta que se cumpla la condición; si no basta, se queda en ese extremo
const lleva=(tonos,hacia,vale)=>{for(let i=0;i<60;i++){if(vale(tonos))return tonos;tonos=tonos.map(t=>mezcla(t,hacia,.05))}return tonos.map(()=>hacia)};
const legible=(c,tonos)=>lleva([c],peor(BLANCO,tonos)>peor(NEGRO,tonos)?BLANCO:NEGRO,([x])=>peor(x,tonos)>=4.5)[0];
// Estilos de texto: clave de i18n.js (le_…) y letra (fuentes/fuentes.css); la primera, «A mano», es la de serie (Julio, 29-12-2026). El título «Gestal» no cambia
const LETRAS={mano:'"Caveat Brush","Lora",cursive',clasica:'"Lora",Georgia,serif',redonda:'"Nunito",sans-serif',moderna:'"Outfit",sans-serif',divertida:'"Fredoka",sans-serif',facil:'"Atkinson Hyperlegible",sans-serif',
  maquina:'"Courier Prime",monospace',elegante:'"Cormorant Garamond",serif',caligrafia:'"Dancing Script",cursive',estrecha:'"Oswald",sans-serif',geometrica:'"Josefin Sans",sans-serif',comic:'"Comic Neue",cursive',
  rotulador:'"Kalam",cursive',cuaderno:'"Patrick Hand",cursive',pincel:'"Pacifico",cursive',plano:'"Architects Daughter",cursive',romana:'"Marcellus",serif',firme:'"Roboto Slab",serif',tecnica:'"Space Grotesk",sans-serif',tebeo:'"Bangers",cursive'};
// GAMA de botones (Ajustes > Personalizar > Botones; Julio, 30-12-2026): solo los de render 3D; los de antes, quitados. Clave de i18n.js y c: sus dos tonos; a: los tonos del botón principal
// y del elegido, y su brillo. El primero, el de serie, está en cristal.css
// velo: lo que se apagan las vetas, para que se lea. m: 1, con texturas en materiales/ (clara, la de todos; oscura, la del botón principal); 2, lisos; 3, de cristal. v: su cristal. Al final, los colores
// de ese material (clave col_… y color), además del suyo natural
const GAMA={macizo:['cr_macizo',null,[['azul','#2f62b0'],['granate','#8c1d52'],['dorado','#e0a63a'],['verde','#2c7a4d'],['morado','#6a45b0'],['turquesa','#3fb0b0']]],
  color:['ma_color',{m:3,c:['#a9d0f8','#6aa9f2'],a:['#2a5fd0','#1c3fa0','#5a92ff'],v:'linear-gradient(160deg,rgba(255,255,255,.35),rgba(255,255,255,0) 50%),linear-gradient(rgba(106,169,242,.78),rgba(106,169,242,.78))',difu:'blur(1.5px) saturate(1.2)'},[['azul','#5d9cec'],['rosa','#ec82aa'],['ambar','#f0b43e'],['verde','#5cc48a'],['morado','#a586ea'],['rojo','#cc3a34']]],
  esmerilado:['ma_esmerilado',{m:3,c:['#f4f7fb','#cfd8e4'],a:['#3a3996','#2d2c86','#5a55e0'],v:'linear-gradient(160deg,rgba(255,255,255,.72),rgba(244,248,255,.5) 50%,rgba(255,255,255,.62))',difu:'blur(8px) saturate(1.1)'},[['azul','#6fa8ee'],['rosa','#f08fb2'],['ambar','#f2b950'],['verde','#66c894'],['morado','#a98cf0'],['gris','#4c525c']]],
  metal:['ma_metal',{m:1,c:['#d9dce0','#b4b9c0'],a:['#2f62b0','#24519a','#7fa8e8']},[['dorado','#d2a640'],['cobre','#b96a40'],['grafito','#444a53'],['azul','#2f62b0'],['granate','#8c1d48'],['verde','#2f7a58']]],
  madera:['ma_madera',{m:1,c:['#e0b67d','#c08c52'],a:['#6b4123','#4a2b15','#a8703c']},[['haya','#ecd2a8'],['cerezo','#9c4a2a'],['nogal','#6b4123'],['ebano','#33261f'],['verde','#55784f'],['azul','#4a6f94']]],
  plastico:['ma_plastico',{m:2,c:['#8fe0d6','#5cc6bb'],a:['#d03a25','#b82c18','#ff8a70']},[['rojo','#cf3524'],['amarillo','#f4c62e'],['azul','#2a6fd6'],['verde','#46b45c'],['rosa','#f08db4'],['blanco','#f4f4f1']]],
  goma:['ma_goma',{m:1,c:['#4b5058','#3a3e45'],a:['#b23a1c','#97300f','#ff7a4d']},[['negro','#24262a'],['rojo','#b53420'],['azul','#2c5590'],['verde','#3c7a48'],['amarillo','#e8b830'],['rosa','#e58aa8']]],
  marmol:['ma_marmol',{m:1,c:['#f6f6f5','#d3d5d9'],a:['#2b3038','#15181d','#6b7482'],velo:['rgba(255,255,255,.22)','rgba(21,24,29,.5)']},[['negro','#23272e'],['verde','#2c5a48'],['rosa','#e8b8b4'],['azul','#5c7ea4'],['crema','#ead9b8'],['granate','#7c2c40']]],
  // La costura se repite en vez de estirarse (rep)
  cuero:['ma_cuero',{m:1,rep:'round',c:['#93522a','#7d4421'],a:['#3a2217','#2a170e','#8a5a3c']},[['negro','#26211f'],['crema','#e6d3b3'],['granate','#74233a'],['azul','#2c4a70'],['verde','#435a3c'],['rosa','#dba6a0']]],
  // Tres más (Julio, 30-12-2026, 21:47)
  ceramica:['ma_ceramica',{m:1,c:['#a5cbb9','#8dbba6'],a:['#1f4186','#173268','#7fa3e6'],velo:['rgba(214,234,225,.3)','rgba(31,65,134,.45)']},[]],
  vaquera:['ma_vaquera',{m:1,rep:'round',c:['#456d9c','#3a5f8b'],a:['#22304c','#182338','#6f86ad'],velo:['rgba(52,86,128,.4)','rgba(28,40,64,.25)']},[]],
  corcho:['ma_corcho',{m:1,c:['#cd9f68','#b98a54'],a:['#5c3b24','#432917','#a57a52'],velo:['rgba(222,184,134,.28)','rgba(80,50,30,.3)']},[]],
  // Simples (Julio, 31-12-2026, 12:26): m 4, un color liso, sin textura, relieve ni brillos. ta: lo escrito en el botón principal
  blanco:['col_blanco',{m:4,c:['#ffffff','#ffffff'],a:['#242c38','#242c38','#242c38']},[]],
  negro:['col_negro',{m:4,c:['#23272e','#23272e'],a:['#f2b632','#f2b632','#f2b632'],ta:ESCRITO},[]],
  azul:['col_azul',{m:4,c:['#2a63c8','#2a63c8'],a:['#12295a','#12295a','#12295a']},[]],
  rojo:['col_rojo',{m:4,c:['#c5322d','#c5322d'],a:['#541212','#541212','#541212']},[]],
  verde:['col_verde',{m:4,c:['#1f774c','#1f774c'],a:['#0d3823','#0d3823','#0d3823']},[]],
  amarillo:['col_amarillo',{m:4,c:['#f6c944','#f6c944'],a:['#3b2f12','#3b2f12','#3b2f12']},[]]};
// Un material con el color elegido para él (o el natural): el color se ajusta para que se lea, y el botón principal lleva el mismo, muy oscuro o casi marfil
function estilo(k,c){
  const g=GAMA[k][1];if(!c)return g;
  if(k==='esmerilado')c=mezcla(c,BLANCO,.3);
  const m=g?.m||3,claro=contraste(ESCRITO,c)>contraste(BLANCO,c),t=claro?ESCRITO:BLANCO,[b]=lleva([c],claro?BLANCO:NEGRO,([x])=>contraste(t,x)>=6);
  const [a]=claro?lleva([mezcla(b,'#14181f',.8)],NEGRO,([x])=>contraste(BLANCO,x)>=6.5):lleva([mezcla(b,'#fff6e6',.8)],BLANCO,([x])=>contraste(ESCRITO,x)>=8);
  const cr=`color-mix(in srgb,${b} var(--tinte,86%),transparent)`,l=k==='esmerilado'&&claro?[.4,.1,.26]:claro?[.3,0,0]:[.12,0,0];
  return {m,c:[mezcla(b,BLANCO,.1),b],a:[a,mezcla(a,NEGRO,.14),mezcla(a,BLANCO,.35)],ta:claro?BLANCO:ESCRITO,propio:true,difu:g?.difu||'blur(1.5px) saturate(1.15)',
    v:m===3?`linear-gradient(160deg,rgba(255,255,255,${l[0]}),rgba(255,255,255,${l[1]}) 50%,rgba(255,255,255,${l[2]})),linear-gradient(${cr},${cr})`:''}}
// Lo que cambia un estilo de la gama: sirve para la app y para su miniatura
function tenido(k,c){
  const g=estilo(k,c);if(!g)return null;
  const t=luz(g.c[1])<.2&&!g.propio||g.propio&&g.ta===ESCRITO?BLANCO:ESCRITO;
  // El canto (aro) y la luz de los redondos salen de la pieza de su material
  const r=k==='color'?'macizo':k,rel=c=>k==='marmol'&&luz(c)<.2?'relieve2':'relieve',n='linear-gradient(transparent,transparent)',u=x=>g.m===4?'none':`url(${r==='macizo'?'cristal/pieza-'+x:`materiales/${k}-${x}`}.webp)`,te=(x,c)=>g.m===4?`linear-gradient(${c},${c})`:g.m===1&&g.propio?`${u(rel(c))} 50% 50%/420px,linear-gradient(${c},${c})`:g.m===1?`${g.velo?`linear-gradient(${g.velo[+(x==='oscura')]},${g.velo[+(x==='oscura')]}),`:''}${u(x)} 50% 50%/420px,linear-gradient(${c},${c})`:`linear-gradient(${mezcla(c,BLANCO,.1)},${c})`;
  const o={vidrio:g.v||te('clara',g.c[g.propio?1:0]),envidrio:t,enazul:g.ta||BLANCO,azul1:g.a[0],azul:g.a[1],brillo:g.a[2],aro:u('panel'),aro1:u('panel'),aro2:u('panel'),gota:n,gota1:n,gota2:n,luz:u('gota'),tapa:'initial',rep:GAMA[k][1]?.rep||'stretch',difu:g.difu||'none'};
  if(g.m!==3){o.tapa=te('oscura',g.a[0]);o.voz=o.tapa;o.envoz=g.ta||BLANCO;let b=t===BLANCO?.8:.42;if(g.propio)for(b=.42;b<.9&&contraste('#a5660c',mezcla(g.c[1],BLANCO,b))<3.1;)b+=.04;o.cab=`linear-gradient(rgba(255,255,255,${b}),rgba(255,255,255,${b})),`+(g.m===1?`${u(g.propio?rel(g.c[1]):'clara')} 0 0/420px`+(g.propio?`,linear-gradient(${g.c[1]},${g.c[1]})`:'')+``:`linear-gradient(${g.c[0]},${g.c[0]})`)}
  return o}
// Un botón simple se llama como su color, también cuando se le pone otro
function nombre(k){const c=GAMA[k][1]?.m===4&&tonos()[k];return c?(n=>n?'col_'+n[0]:'color')(COLOR.lista.fondo.find(x=>x[1]===c)):GAMA[k][0]}
// El papel de un color de fondo: sus tonos, de claro a oscuro, lo que se escribe encima y el fondo ya montado; «mini», para las miniaturas
function papel(c,mini){
  const usado=c===CUBOS||c===GASTADO,claro=contraste(TINTA,c)>contraste(BLANCO,c),t=usado?'#14181d':claro?TINTA:BLANCO;
  const tonos=usado?['#e4e5e5',c,'#94979a','#85888b']:c===AZUL?SERIE.fondo:c===CREMA?['#e6e1d7',c,'#cfc8ba']:lleva([mezcla(c,BLANCO,claro?.4:.14),c,mezcla(c,NEGRO,claro?.1:.3)],claro?BLANCO:NEGRO,x=>peor(t,x)>=4.5);
  return {usado,t,tonos,foto:!!FOTO[c],css:FOTO[c]?`url(fondos/${FOTO[c]}.webp) 50% 50%/cover no-repeat,linear-gradient(${tonos[1]},${tonos[1]})`:DIBUJO[c]?`url(fondos/${DIBUJO[c]}.webp) 50% 0/cover no-repeat,linear-gradient(${tonos[1]},${tonos[1]})`:(usado?`url(desgastado.webp) 0 0/${mini?260:600}px,`:'')+(c===CUBOS?`url(mancha-roja.webp) ${mini?'112% -4%/46%':'calc(50vw + min(50vw - 100px,113px) - 100px) calc(max(16px,env(safe-area-inset-top)) + 142px + var(--sep,14px) + var(--sep,14px))/200px'} auto no-repeat,url(manchas.webp) 50% ${mini?'80%/125%':'62%/min(128vw,860px)'} auto no-repeat,`:'')+(usado?`url(desconchado.webp) 50% 0/${mini?'150%':'560px'} auto no-repeat,`:'')+`linear-gradient(160deg,${tonos[0]},${tonos[1]} 55%,${tonos[2]})`}}
let D={};const tonos=()=>D.tonos||={},puesto=()=>D.cristal||'macizo';
try{const g=JSON.parse(localStorage.getItem(CLAVE));for(const p of PARTES)if(/^#[0-9a-f]{6}$/i.test(g?.[p]))D[p]=g[p].toLowerCase();if(ESTILOS.some(e=>e[1]===g?.base))D.base=g.base;if(Object.hasOwn(LETRAS,g?.letra))D.letra=g.letra;if(g?.cristal!=='macizo'&&Object.hasOwn(GAMA,g?.cristal))D.cristal=g.cristal;
  // El color de cada material (tonos). El color suelto de antes pasa a ser el del cristal
  const to=g?.tonos||(g?.botones?{macizo:g.botones}:{});if(g?.botones)delete D.cristal;D.tonos=Object.fromEntries(Object.entries(to).filter(([k,c])=>Object.hasOwn(GAMA,k)&&/^#[0-9a-f]{6}$/i.test(c)))}catch(e){}
function aplica(){
  const v={};if(D.letra)v.letra=LETRAS[D.letra];let {fondo,metal,azul}=SERIE;
  const f=D.fondo||CUBOS,p=papel(f);fondo=p.tonos;
  if(f!==AZUL){v.fondo=p.css;v.liso=fondo[1];v.sobre=p.t;v.sobre2=legible(mezcla(p.t,f,.2),fondo);v.error=legible('#c22f1f',fondo)}
  if(p.foto&&!D.texto){v.halo=p.t===BLANCO?'0 0 3px rgba(10,12,24,.95),0 1px 9px rgba(10,12,24,.8)':'0 0 3px rgba(255,250,242,.95),0 0 9px rgba(255,250,242,.85)';if(puesto()==='macizo'&&!tonos().macizo)v.halo2=v.halo}
  // El material de los botones, con su color
  const tinte=estilo(puesto(),tonos()[puesto()]);
  if(tinte){Object.assign(v,tenido(puesto(),tonos()[puesto()]));azul=tinte.a.slice(0,2)}
  if(D.texto){
    const c=D.texto,claros=[...metal,'#d5dde5'];
    v.tinta=legible(c,claros);v.gris=legible(mezcla(v.tinta,'#808080',.25),claros);v.aviso=v.gris;v.sobre=legible(c,fondo);v.sobre2=v.sobre;v.enazul=legible(c,azul);if(v.envoz)v.envoz=v.enazul;if(tinte)v.envidrio=legible(c,tinte.c)}
  // La estrella de las favoritas, siempre del dorado del cubo; lo que cambia es su filo, oscuro o claro según el fondo, para que se distinga
  {const d=tinte?tinte.c[1]:fondo[1];if(contraste(TINTA,d)>contraste(BLANCO,d))v.filo='#5c390b'}
  // En los fondos oscuros la bruma también es oscura
  if(!tinte&&p.t===BLANCO)v.vidrio='var(--humo)';
  // Sobre una imagen, el cristal lleva algo más de bruma
  if(!tinte&&p.foto)v.vidrio=p.t===BLANCO?'linear-gradient(rgba(14,16,30,.3),rgba(14,16,30,.3))':'linear-gradient(rgba(255,250,242,.4),rgba(255,250,242,.4))';
  // El encabezado, de cristal como lo demás: sobre un fondo claro el título se lee con poca bruma, y lo escrito en el cristal va en negro; sobre uno oscuro, cristal lechoso
  const facil=p.usado||luz(fondo[1])>.5&&contraste('#a5660c',fondo[1])>=3;v.cab0=v.cab;v.cab=v.cab||(facil?'var(--niebla)':'var(--leche)');
  if(facil&&!tinte&&!D.texto)v.envidrio='#0b0b0d';
  // Con un tinte claro, el encabezado también se tiñe, más suave para que se lea el título
  if(tinte&&!v.cab0&&luz(tinte.c[1])>.3){const [x,y]=tinte.c.map((c,i)=>mezcla(c,BLANCO,i?.55:.4)),o=facil?70:90;v.cab=`linear-gradient(155deg,color-mix(in srgb,${x} var(--tinte,${o}%),transparent),color-mix(in srgb,${y} var(--tinte,${o}%),transparent))`}
  if(v.envidrio)v.envacio=v.envidrio;
  if(D.texto)v.maciza='100%';
  const r=document.documentElement;r.removeAttribute('style');delete v.cab0;const est=puesto();r.classList.toggle('macizo',est==='macizo');r.classList.toggle('color',est==='color'&&!tinte.propio);r.classList.toggle('material',!!tinte);r.classList.toggle('simple',tinte?.m===4);for(const k in v)r.style.setProperty('--'+k,v[k]);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',fondo[1])}
window.COLOR={
  // Colores sueltos de cada parte: nombre (clave col_… de i18n.js) y color. En el texto, el primero es el de siempre
  lista:{
    fondo:[['verde','#3d6b58'],['granate','#7b3048'],['morado','#5b4b8a'],['turquesa','#2f7480']],
    texto:[['auto',TINTA],['azul','#1c3f7c'],['verde','#23633b'],['granate','#8a1050'],['morado','#5b3a98'],['turquesa','#14606b'],['marron','#7a4a12']]},
  estilos:ESTILOS.map(([n,c])=>({n,c,css:papel(c,true).css})),
  elegido:p=>D[p]||(p==='fondo'?CUBOS:''),
  // El color suelto que está puesto; vacío si manda un estilo
  suelto:p=>p==='texto'?D.texto||'':p==='fondo'&&ESTILOS.some(e=>e[1]===COLOR.elegido(p))?'':D[p]||'',
  get cambiado(){return PARTES.some(p=>D[p])||!!D.cristal||!!Object.keys(tonos()).length},
  // El preestablecido, el primer círculo de «Elegir otro color» (Julio, 31-12-2026): el último fondo elegido (D.base), el color propio del botón puesto o el automático del texto.
  // n: su nombre; c: lo que se guarda al tocarlo; css: cómo se ve
  original(p){
    if(p==='fondo'){const c=COLOR.suelto(p)?D.base||CUBOS:COLOR.elegido(p),[n]=ESTILOS.find(e=>e[1]===c);return {n:'es_'+n,c,css:papel(c,true).css}}
    if(p==='texto'){const c=papel(D.fondo||CUBOS).t;return {n:'col_auto',c:TINTA,css:`linear-gradient(${c},${c})`}}
    const k=puesto(),v=tenido(k,'');return {n:GAMA[k][0],c:'',css:(v?v.vidrio:'linear-gradient(160deg,rgba(255,255,255,.6),rgba(255,255,255,.15) 60%,rgba(255,255,255,.45))')+','+papel(D.fondo||CUBOS,true).css}},
  pon(p,c){if(p==='fondo'){const antes=COLOR.elegido(p);if(ESTILOS.some(e=>e[1]===c))delete D.base;else if(antes!==CUBOS&&ESTILOS.some(e=>e[1]===antes))D.base=antes}
    if(c===(p==='fondo'?CUBOS:p==='texto'?TINTA:''))delete D[p];else D[p]=c.toLowerCase();COLOR.guarda()},
  deSerie(){for(const p of PARTES)delete D[p];delete D.base;delete D.cristal;delete D.tonos;COLOR.guarda()},
  letras:LETRAS,get letra(){return D.letra||'mano'},ponLetra(l){if(l==='mano')delete D.letra;else D.letra=l;COLOR.guarda()},
  // La gama de botones: cada material recuerda su color
  get gama(){return Object.entries(GAMA).map(([k,g])=>({k,get n(){return nombre(k)},css:COLOR.miniatura(k)}))},
  miniatura(k){const v=tenido(k,tonos()[k]);return v?Object.entries(v).map(([x,y])=>`--${x}:${y}`).join(';'):''},
  get cristal(){return puesto()},ponCristal(c){if(c==='macizo')delete D.cristal;else D.cristal=c;COLOR.guarda()},
  // El color del material puesto; vacío si es el suyo natural. Se elige entre los de lista.fondo, iguales en las tres pantallas
  get tono(){return tonos()[puesto()]||''},
  ponTono(c){if(c)tonos()[puesto()]=c.toLowerCase();else delete tonos()[puesto()];COLOR.guarda()},
  fondoMini(){const p=papel(D.fondo||CUBOS,true);return {css:p.css,oscuro:p.t===BLANCO}},
  guarda(){try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}aplica()}};
aplica();
})();
