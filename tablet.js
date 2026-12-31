// En la tablet, Gestal llena la pantalla (Julio, 31-12-2026): todo se ve un poco más grande y, tumbada, va en dos columnas.
// El móvil y el ordenador no cambian
(()=>{const meta=document.querySelector('meta[name=viewport]'),base=meta.content,pie=matchMedia('(orientation:portrait)');
  const tablet=window.ES_TABLET??(matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)>=600);
  if(!tablet)return;
  const pon=()=>{document.documentElement.classList.add('tablet');document.documentElement.classList.toggle('apaisada',!pie.matches);
    meta.content=base.replace(/width=device-width, *initial-scale=1/,'width='+(pie.matches?640:1100))};
  // Al girarla se vuelve a medir, ya con las columnas cambiadas
  pon();pie.addEventListener('change',()=>{pon();requestAnimationFrame(()=>dispatchEvent(new Event('resize')))})})();
