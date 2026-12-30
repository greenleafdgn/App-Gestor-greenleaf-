// COLORES y LETRA que elige cada persona en Ajustes > Personalizar: fondo, botones, texto, gama de botones y estilo de texto. Se guardan en su dispositivo.
// Va en <head> para que la pantalla ya salga con ellos. Sin elegir nada, valen los de estilo.css.
// De cada color salen sus tonos, y se aclaran u oscurecen lo justo para que siempre se lea (contraste de 4,5 o más).
(function(){
const CLAVE='gestal-tema',PARTES=['fondo','botones','texto'],BLANCO='#ffffff',NEGRO='#000000',TINTA='#1f2933';
const SERIE={fondo:['#577ba9','#42648f','#2b4872'],metal:['#eef2f6','#c4d3e3','#a9bed4'],azul:['#3a3996','#2d2c86']};
// ESTILOS de fondo (Ajustes > Personalizar > Fondo): clave de i18n.js (es_…) y color; el primero es el de serie (Julio, 29-12-2026).
// Los dos grises desgastados llevan textura (desgastado.webp, un mosaico sin juntas) y, detrás del encabezado, la pintura más saltada
// (desconchado.webp), para que se note el cristal; el primero, además, los tres cubos del logo
// como manchas (manchas.webp) y otra rojiza detrás del botón de Ajustes (mancha-roja.webp); se reconocen por su color, que solo cambia en una cifra
const CUBOS='#bfc1c2',GASTADO='#bfc1c3',AZUL='#42648f',CREMA='#dcd6c9';
const ESTILOS=[['cubos',CUBOS],['gastado',GASTADO],['plata','#d3d7dc'],['perla','#f0eeea'],['crema',CREMA],['melocoton','#f0d3b8'],['rosa','#ecd0d0'],['lavanda','#d9d2ea'],['celeste','#c6dcec'],['agua','#c8e0d4'],['azul',AZUL],['noche','#1d2440']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mezcla=(a,b,n)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*n).toString(16).padStart(2,'0')).join('')};
const luz=h=>{const [r,g,b]=rgb(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contraste=(a,b)=>{const [x,y]=[luz(a),luz(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const peor=(c,tonos)=>Math.min(...tonos.map(t=>contraste(c,t)));
// Acerca un color al blanco o al negro hasta que se cumpla la condición; si no basta, se queda en ese extremo
const lleva=(tonos,hacia,vale)=>{for(let i=0;i<60;i++){if(vale(tonos))return tonos;tonos=tonos.map(t=>mezcla(t,hacia,.05))}return tonos.map(()=>hacia)};
const legible=(c,tonos)=>lleva([c],peor(BLANCO,tonos)>peor(NEGRO,tonos)?BLANCO:NEGRO,([x])=>peor(x,tonos)>=4.5)[0];
// Estilos de texto: clave de i18n.js (le_…) y letra (fuentes/fuentes.css); la primera, «A mano», es la de serie (Julio, 29-12-2026). El título «Gestal» no cambia
const LETRAS={mano:'"Caveat Brush","Lora",cursive',clasica:'"Lora",Georgia,serif',redonda:'"Nunito",sans-serif',moderna:'"Outfit",sans-serif',divertida:'"Fredoka",sans-serif',facil:'"Atkinson Hyperlegible",sans-serif'};
// GAMA de botones (Ajustes > Personalizar > Botones; Julio, 29-12-2026): clave de i18n.js y, en los teñidos, c: sus dos tonos; a: los tonos del botón principal y
// del elegido, y su brillo; ta: lo escrito en ellos, si no es blanco; o: lo que tapa, en % (los de los cubos del logo, casi macizos). Los tres primeros, sin teñir, están en cristal.css
// velo: lo que se apagan las vetas, para que se lea. Los de render 3D llevan m: 1, con texturas en materiales/ (clara, la de todos; oscura, la del botón principal); 2, lisos; 3, de cristal. v: su cristal o su color
const GAMA={macizo:['cr_macizo'],
  metal:['ma_metal',{m:1,c:['#d9dce0','#b4b9c0'],a:['#2f62b0','#24519a','#7fa8e8']}],
  madera:['ma_madera',{m:1,c:['#e0b67d','#c08c52'],a:['#6b4123','#4a2b15','#a8703c']}],
  plastico:['ma_plastico',{m:2,c:['#8fe0d6','#5cc6bb'],a:['#d03a25','#b82c18','#ff8a70']}],
  color:['ma_color',{m:3,c:['#a9d0f8','#6aa9f2'],a:['#2a5fd0','#1c3fa0','#5a92ff'],v:'linear-gradient(160deg,rgba(255,255,255,.35),rgba(255,255,255,0) 50%),linear-gradient(rgba(106,169,242,.78),rgba(106,169,242,.78))',difu:'blur(1.5px) saturate(1.2)'}],
  esmerilado:['ma_esmerilado',{m:3,c:['#f4f7fb','#cfd8e4'],a:['#3a3996','#2d2c86','#5a55e0'],v:'linear-gradient(160deg,rgba(255,255,255,.72),rgba(244,248,255,.5) 50%,rgba(255,255,255,.62))',difu:'blur(8px) saturate(1.1)'}],
  goma:['ma_goma',{m:1,c:['#4b5058','#3a3e45'],a:['#b23a1c','#97300f','#ff7a4d']}],
  marmol:['ma_marmol',{m:1,c:['#f6f6f5','#d3d5d9'],a:['#2b3038','#15181d','#6b7482'],velo:['rgba(255,255,255,.22)','rgba(21,24,29,.5)']}],
  opaco:['cr_opaco'],transparente:['cr_transparente'],
  ahumado:['cr_ahumado',{c:['#3a3e4d','#1b1e29'],a:['#3a3996','#2d2c86','#6f6af0'],o:74}],
  nacar:['cr_nacar',{c:['#ffffff','#efe9f6'],a:['#3a3996','#2d2c86','#5a55e0'],o:80}],
  celeste:['es_celeste',{c:['#d3ecfc','#a3d0f0'],a:['#1f64a6','#174f88','#4fb0f5'],o:76}],
  menta:['cr_menta',{c:['#d2f3e2','#9bdabd'],a:['#1c7355','#125741','#3fd0a0'],o:76}],
  lavanda:['es_lavanda',{c:['#e6dcfb','#c3aeee'],a:['#6442ad','#4d3190','#a084f5'],o:76}],
  rosa:['cr_rosa',{c:['#fbdde6','#f0b0c5'],a:['#a82a5f','#861a48','#f5709f'],o:76}],
  melocoton:['es_melocoton',{c:['#fde3cb','#f3bd8f'],a:['#a8501c','#873c10','#ffa05a'],o:76}],
  azul:['col_azul',{c:['#2f62a8','#1c4279'],a:['#e9b44a','#cf922a','#ffe08a'],ta:'#0b0b0d',o:92}],
  granate:['col_granate',{c:['#8c2450','#651337'],a:['#e9b44a','#cf922a','#ffe08a'],ta:'#0b0b0d',o:92}],
  dorado:['cr_dorado',{c:['#f1cb77','#d9a03a'],a:['#8c2450','#6d163d','#e0608f'],o:92}],
  // Con figuras abstractas (figuras/, mosaicos sin juntas; f: el archivo). Con texto negro todos sus colores son claros, y con texto blanco, oscuros
  bloques:['fi_bloques',{f:1,c:['#2b5590','#1b3b6b'],a:['#e9b44a','#cf922a','#ffe08a'],ta:'#0b0b0d'}],
  ondas:['fi_ondas',{f:1,c:['#d8f1f5','#7cc0dc'],a:['#1a6a8a','#12506c','#4fc4e8']}],
  circulos:['fi_circulos',{f:1,c:['#fdeedd','#f2946f'],a:['#a8431c','#873110','#ff9a6a']}],
  triangulos:['fi_triangulos',{f:1,c:['#f3e4fb','#bda5ee'],a:['#6442ad','#4d3190','#a084f5']}],
  confeti:['fi_confeti',{f:1,c:['#fbfaf6','#f0e9da'],a:['#3a3996','#2d2c86','#5a55e0']}],
  manchas:['fi_manchas',{f:1,c:['#25408f','#1b2050'],a:['#f3bd8f','#e39a63','#ffe0c0'],ta:'#0b0b0d'}]};
// Lo que cambia un estilo de la gama: sirve para la app y para su miniatura. «--tinte» es 100 % para quien pide menos transparencias
function tenido(k){
  const g=GAMA[k][1];if(!g)return null;
  const t=luz(g.c[1])<.2?BLANCO:'#0b0b0d',m=c=>`color-mix(in srgb,${c} var(--tinte,${g.o}%),transparent)`;
  if(g.m){  // De render 3D: el canto (aro) y la luz de los redondos salen de la pieza de su material
    const r=k==='color'?'macizo':k,n='linear-gradient(transparent,transparent)',u=x=>`url(${r==='macizo'?'cristal/pieza-'+x:`materiales/${k}-${x}`}.webp)`,te=(x,c)=>g.m===1?`${g.velo?`linear-gradient(${g.velo[+(x==='oscura')]},${g.velo[+(x==='oscura')]}),`:''}${u(x)} 50% 50%/420px,linear-gradient(${c},${c})`:`linear-gradient(${mezcla(c,BLANCO,.1)},${c})`;
    const o={vidrio:g.v||te('clara',g.c[0]),envidrio:t,enazul:BLANCO,azul1:g.a[0],azul:g.a[1],brillo:g.a[2],aro:u('panel'),aro1:u('panel'),aro2:u('panel'),gota:n,gota1:n,gota2:n,luz:u('gota'),difu:g.difu||'none'};
    if(g.m<3){o.tapa=te('oscura',g.a[0]);o.voz=o.tapa;o.envoz=BLANCO;const b=t===BLANCO?.8:.42;o.cab=`linear-gradient(rgba(255,255,255,${b}),rgba(255,255,255,${b})),`+(g.m===1?`${u('clara')} 0 0/420px`:`linear-gradient(${g.c[0]},${g.c[0]})`)}
    return o}
  return {vidrio:g.f?`linear-gradient(rgba(255,255,255,${t===BLANCO?.1:.34}),transparent 55%),url(figuras/${k}.svg) 50% 50%/${t===BLANCO?200:210}px,linear-gradient(${g.c[1]},${g.c[1]})`:`linear-gradient(155deg,${m(mezcla(g.c[0],BLANCO,.12))},${m(g.c[0])} 40%,${m(g.c[1])})`,envidrio:t,enazul:g.ta||BLANCO,azul1:g.a[0],azul:g.a[1],brillo:g.a[2],aro:t===BLANCO?'var(--aro2)':'var(--aro1)',gota:t===BLANCO?'var(--gota2)':'var(--gota1)'}}
// El papel de un color de fondo: sus tonos, de claro a oscuro, lo que se escribe encima y el fondo ya montado; «mini», para las miniaturas
function papel(c,mini){
  const usado=c===CUBOS||c===GASTADO,claro=contraste(TINTA,c)>contraste(BLANCO,c),t=usado?'#14181d':claro?TINTA:BLANCO;
  const tonos=usado?['#e4e5e5',c,'#94979a','#85888b']:c===AZUL?SERIE.fondo:c===CREMA?['#e6e1d7',c,'#cfc8ba']:lleva([mezcla(c,BLANCO,claro?.4:.14),c,mezcla(c,NEGRO,claro?.1:.3)],claro?BLANCO:NEGRO,x=>peor(t,x)>=4.5);
  return {usado,t,tonos,css:(usado?`url(desgastado.webp) 0 0/${mini?260:600}px,`:'')+(c===CUBOS?`url(mancha-roja.webp) ${mini?'112% -4%/46%':'calc(50vw + min(50vw - 100px,113px) - 100px) calc(max(16px,env(safe-area-inset-top)) + 142px + var(--sep,14px) + var(--sep,14px))/200px'} auto no-repeat,url(manchas.webp) 50% ${mini?'80%/125%':'62%/min(128vw,860px)'} auto no-repeat,`:'')+(usado?`url(desconchado.webp) 50% 0/${mini?'150%':'560px'} auto no-repeat,`:'')+`linear-gradient(160deg,${tonos[0]},${tonos[1]} 55%,${tonos[2]})`}}
let D={};
try{const g=JSON.parse(localStorage.getItem(CLAVE));for(const p of PARTES)if(/^#[0-9a-f]{6}$/i.test(g?.[p]))D[p]=g[p].toLowerCase();if(Object.hasOwn(LETRAS,g?.letra))D.letra=g.letra;if(g?.cristal!=='macizo'&&Object.hasOwn(GAMA,g?.cristal))D.cristal=g.cristal}catch(e){}
function aplica(){
  const v={};if(D.letra)v.letra=LETRAS[D.letra];let {fondo,metal,azul}=SERIE;
  const f=D.fondo||CUBOS,p=papel(f);fondo=p.tonos;
  if(f!==AZUL){v.fondo=p.css;v.liso=fondo[1];v.sobre=p.t;v.sobre2=legible(mezcla(p.t,f,.2),fondo);v.error=legible('#c22f1f',fondo)}
  if(D.botones){
    const c=D.botones;
    metal=lleva([.9,.68,.54].map(n=>mezcla(c,BLANCO,n)),BLANCO,x=>peor(TINTA,x)>=6);
    const [b]=lleva([c],NEGRO,([x])=>contraste(BLANCO,x)>=6.5);azul=[lleva([mezcla(b,BLANCO,.16)],NEGRO,([x])=>contraste(BLANCO,x)>=4.5)[0],b];
    v.metal=`linear-gradient(115deg,${metal[0]},${metal[1]} 55%,${metal[2]})`;v.linea=mezcla(c,mezcla(metal[2],BLANCO,.1),.55);v.canto=mezcla(c,metal[2],.5);
    v.azul1=azul[0];v.azul=azul[1];v.vidrio=`linear-gradient(${azul[0]},${azul[1]})`;v.envidrio=v.envoz=BLANCO;v.voz=v.vidrio;v.maciza='100%';v.aro='var(--aro2)';v.gota='var(--gota2)';v.brillo=mezcla(c,BLANCO,.35);v.elegido=mezcla(c,BLANCO,.89);v.gris=v.aviso=legible('#46525e',metal)}
  // Un estilo teñido de la gama. Si además se ha elegido un color de botones, manda el color
  const tinte=!D.botones&&D.cristal&&GAMA[D.cristal][1];
  if(tinte){Object.assign(v,tenido(D.cristal));azul=tinte.a.slice(0,2)}
  if(D.texto){
    const c=D.texto,claros=[...metal,'#d5dde5'];
    v.tinta=legible(c,claros);v.gris=legible(mezcla(v.tinta,'#808080',.25),claros);v.aviso=v.gris;v.sobre=legible(c,fondo);v.sobre2=v.sobre;v.enazul=legible(c,azul);if(D.botones)v.envidrio=v.envoz=v.enazul;else if(tinte)v.envidrio=legible(c,tinte.c)}
  // La estrella de las favoritas, siempre del dorado del cubo; lo que cambia es su filo, oscuro o claro según el fondo, para que se distinga
  {const d=tinte?tinte.c[1]:(D.botones?azul:fondo)[1];if(contraste(TINTA,d)>contraste(BLANCO,d))v.filo='#5c390b'}
  // En los fondos oscuros la bruma también es oscura
  if(!D.botones&&!tinte&&p.t===BLANCO)v.vidrio='var(--humo)';
  // El encabezado, de cristal como lo demás: sobre un fondo claro el título se lee con poca bruma, y lo escrito en el cristal va en negro; sobre uno oscuro, cristal lechoso
  const facil=p.usado||luz(fondo[1])>.5&&contraste('#a5660c',fondo[1])>=3;v.cab0=v.cab;v.cab=v.cab||(facil?'var(--niebla)':'var(--leche)');
  if(facil&&!D.botones&&!tinte&&!D.texto)v.envidrio='#0b0b0d';
  // Con un tinte claro, el encabezado también se tiñe, más suave para que se lea el título
  if(tinte&&!v.cab0&&luz(tinte.c[1])>.3){const [x,y]=tinte.c.map((c,i)=>mezcla(c,BLANCO,i?.55:.4)),o=facil?70:90;v.cab=`linear-gradient(155deg,color-mix(in srgb,${x} var(--tinte,${o}%),transparent),color-mix(in srgb,${y} var(--tinte,${o}%),transparent))`}
  if(v.envidrio)v.envacio=v.envidrio;
  if(D.texto)v.maciza='100%';
  const r=document.documentElement;r.removeAttribute('style');delete v.cab0;const est=D.botones&&!['opaco','transparente'].includes(D.cristal)?'macizo':D.cristal||'macizo';for(const k of ['transparente','macizo','color'])r.classList.toggle(k,est===k);r.classList.toggle('material',!!tinte?.m);for(const k in v)r.style.setProperty('--'+k,v[k]);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',fondo[1])}
window.COLOR={
  // Colores sueltos de cada parte: nombre (clave col_… de i18n.js) y color. En el texto, el primero es el de siempre
  lista:{
    fondo:[['verde','#3d6b58'],['granate','#7b3048'],['morado','#5b4b8a'],['turquesa','#2f7480']],
    botones:[['verde','#2c6b45'],['granate','#8a1050'],['morado','#5b3a98'],['turquesa','#1a6a75'],['gris','#46525e'],['ambar','#a86c08']],
    texto:[['auto',TINTA],['azul','#1c3f7c'],['verde','#23633b'],['granate','#8a1050'],['morado','#5b3a98'],['turquesa','#14606b'],['marron','#7a4a12']]},
  estilos:ESTILOS.map(([n,c])=>({n,c,css:papel(c,true).css})),
  elegido:p=>D[p]||(p==='fondo'?CUBOS:''),
  // El color suelto que está puesto; vacío si manda un estilo
  suelto:p=>p==='texto'?D.texto||TINTA:p==='fondo'&&ESTILOS.some(e=>e[1]===COLOR.elegido(p))?'':D[p]||'',
  get cambiado(){return PARTES.some(p=>D[p])||!!D.cristal&&D.cristal!=='transparente'},
  pon(p,c){if(c===(p==='fondo'?CUBOS:p==='texto'?TINTA:''))delete D[p];else D[p]=c.toLowerCase();COLOR.guarda()},
  deSerie(){for(const p of PARTES)delete D[p];if(D.cristal!=='transparente')delete D.cristal;COLOR.guarda()},
  letras:LETRAS,get letra(){return D.letra||'mano'},ponLetra(l){if(l==='mano')delete D.letra;else D.letra=l;COLOR.guarda()},
  // La gama de botones: lo último que se toca manda, así que elegir un estilo quita el color de botones que hubiera
  gama:Object.entries(GAMA).map(([k,g])=>{const v=tenido(k);return {k,n:g[0],figura:!!g[1]?.f,render:k==='macizo'||!!g[1]?.m,css:v?Object.entries(v).map(([x,y])=>`--${x}:${y}`).join(';'):''}}),
  get cristal(){return D.botones?'':D.cristal||'macizo'},ponCristal(c){delete D.botones;if(c==='macizo')delete D.cristal;else D.cristal=c;COLOR.guarda()},
  fondoMini(){const p=papel(D.fondo||CUBOS,true);return {css:p.css,oscuro:p.t===BLANCO}},
  guarda(){try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}aplica()}};
aplica();
})();
