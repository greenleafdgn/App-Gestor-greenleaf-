// COLORES y LETRA que elige cada persona en Ajustes > Personalizar: fondo, botones, texto, cristal y estilo de texto. Se guardan en su dispositivo.
// Va en <head> para que la pantalla ya salga con ellos. Sin elegir nada, valen los de estilo.css.
// De cada color salen sus tonos, y se aclaran u oscurecen lo justo para que siempre se lea (contraste de 4,5 o más).
(function(){
const CLAVE='gestal-tema',PARTES=['fondo','botones','texto'],BLANCO='#ffffff',NEGRO='#000000',TINTA='#1f2933';
const SERIE={fondo:['#577ba9','#42648f','#2b4872'],metal:['#eef2f6','#c4d3e3','#a9bed4'],azul:['#3a3996','#2d2c86']};
// ESTILOS de fondo (Ajustes > Estilos): clave de i18n.js (es_…) y color; el primero es el de serie (Julio, 29-12-2026).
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
// El papel de un color de fondo: sus tonos, de claro a oscuro, lo que se escribe encima y el fondo ya montado; «mini», para las miniaturas
function papel(c,mini){
  const usado=c===CUBOS||c===GASTADO,claro=contraste(TINTA,c)>contraste(BLANCO,c),t=usado?'#14181d':claro?TINTA:BLANCO;
  const tonos=usado?['#e4e5e5',c,'#94979a','#85888b']:c===AZUL?SERIE.fondo:c===CREMA?['#e6e1d7',c,'#cfc8ba']:lleva([mezcla(c,BLANCO,claro?.4:.14),c,mezcla(c,NEGRO,claro?.1:.3)],claro?BLANCO:NEGRO,x=>peor(t,x)>=4.5);
  return {usado,t,tonos,css:(usado?`url(desgastado.webp) 0 0/${mini?260:600}px,`:'')+(c===CUBOS?`url(mancha-roja.webp) ${mini?'112% -4%/46%':'calc(50vw + min(50vw - 100px,113px) - 100px) calc(max(12px,env(safe-area-inset-top)) + 174px + var(--aire,0px) + var(--aire,0px))/200px'} auto no-repeat,url(manchas.webp) 50% ${mini?'80%/125%':'62%/min(128vw,860px)'} auto no-repeat,`:'')+(usado?`url(desconchado.webp) 50% 0/${mini?'150%':'560px'} auto no-repeat,`:'')+`linear-gradient(160deg,${tonos[0]},${tonos[1]} 55%,${tonos[2]})`}}
let D={};
try{const g=JSON.parse(localStorage.getItem(CLAVE));for(const p of PARTES)if(/^#[0-9a-f]{6}$/i.test(g?.[p]))D[p]=g[p].toLowerCase();if(Object.hasOwn(LETRAS,g?.letra))D.letra=g.letra;if(g?.cristal==='transparente')D.cristal=g.cristal}catch(e){}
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
  if(D.texto){
    const c=D.texto,claros=[...metal,'#d5dde5'];
    v.tinta=legible(c,claros);v.gris=legible(mezcla(v.tinta,'#808080',.25),claros);v.aviso=v.gris;v.sobre=legible(c,fondo);v.sobre2=v.sobre;v.enazul=legible(c,azul);if(D.botones)v.envidrio=v.envoz=v.enazul}
  // La estrella de las favoritas, siempre del dorado del cubo; lo que cambia es su filo, oscuro o claro según el fondo, para que se distinga
  {const d=(D.botones?azul:fondo)[1];if(contraste(TINTA,d)>contraste(BLANCO,d))v.filo='#5c390b'}
  // En los fondos oscuros la bruma también es oscura
  if(!D.botones&&p.t===BLANCO)v.vidrio='var(--humo)';
  // El encabezado, de cristal como lo demás: sobre un fondo claro el título se lee con poca bruma, y lo escrito en el cristal va en negro; sobre uno oscuro, cristal lechoso
  const facil=p.usado||luz(fondo[1])>.5&&contraste('#a5660c',fondo[1])>=3;v.cab=facil?'var(--niebla)':'var(--leche)';
  if(facil&&!D.botones&&!D.texto)v.envidrio='#0b0b0d';if(D.texto)v.maciza='100%';
  const r=document.documentElement;r.removeAttribute('style');r.classList.toggle('transparente',!!D.cristal);for(const k in v)r.style.setProperty('--'+k,v[k]);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',fondo[1])}
window.COLOR={
  // Los de cada parte: nombre (clave col_… de i18n.js) y color; el primero es el de siempre
  lista:{
    fondo:[['cubos',CUBOS],['crema',CREMA],['azul',AZUL],['verde','#3d6b58'],['granate','#7b3048'],['morado','#5b4b8a'],['turquesa','#2f7480']],
    botones:[['azul','#2d2c86'],['verde','#2c6b45'],['granate','#8a1050'],['morado','#5b3a98'],['turquesa','#1a6a75'],['gris','#46525e'],['ambar','#a86c08']],
    texto:[['auto',TINTA],['azul','#1c3f7c'],['verde','#23633b'],['granate','#8a1050'],['morado','#5b3a98'],['turquesa','#14606b'],['marron','#7a4a12']]},
  estilos:ESTILOS.map(([n,c])=>({n,c,css:papel(c,true).css})),
  elegido:p=>D[p]||COLOR.lista[p][0][1],
  pon(p,c){if(c===COLOR.lista[p][0][1])delete D[p];else D[p]=c.toLowerCase();COLOR.guarda()},
  deSerie(){for(const p of PARTES)delete D[p];COLOR.guarda()},
  letras:LETRAS,get letra(){return D.letra||'mano'},ponLetra(l){if(l==='mano')delete D.letra;else D.letra=l;COLOR.guarda()},
  // El cristal, opaco de serie o transparente (Julio, 29-12-2026): los valores de cada uno están en cristal.css. Con color de botones, estos son macizos
  get cristal(){return D.cristal||'opaco'},ponCristal(c){if(c==='opaco')delete D.cristal;else D.cristal=c;COLOR.guarda()},get macizo(){return !!D.botones},
  fondoMini(){const p=papel(D.fondo||CUBOS,true);return {css:p.css,oscuro:p.t===BLANCO}},
  guarda(){try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}aplica()}};
aplica();
})();
