// TEXTOS de Gestal, en español e inglés. Las claves «ins...» son las de instalar.js.
// «|» en una clave = salto de línea dentro del dibujo. {n} = nombre que se sustituye.
(function(){
const TEXTOS={
es:{
  lema:'Tus apps, ordenadas y a mano', appNombre:'Gestal',
  dias:'Buenos días', tardes:'Buenas tardes', noches:'Buenas noches',
  buscar:'Buscar una app', borrar:'Borrar la búsqueda', voz:'Abrir una app con la voz', ajustes:'Ajustes', cerrar:'Cerrar',
  todas:'Todas', favoritas:'Favoritas', ordenar:'Ordenar', oNombre:'Nombre (A–Z)', oUso:'Las que más uso', oNuevas:'Añadidas recientemente', oMio:'Mi orden',
  verLista:'Ver en lista', verCuadros:'Ver en cuadros', acceso:'Acceso rápido', accNuevo:'Añadir', accPon:'Elegir las apps de acceso rápido', accP:'Toca las apps que quieras tener a mano. Son las que llevan la estrella.', accMovido:'Acceso rápido cambiado de sitio', apps:'Mis apps',
  anadir:'Añadir apps', vacioT:'Aún no tienes apps aquí', vacioP:'Añade las que más usas y las tendrás siempre a mano.',
  nadaT:'No hay ninguna app con ese nombre', nadaP:'Prueba con otra palabra.', nadaF:'Toca la estrella de una app para tenerla aquí.', verTodas:'Ver todas',
  abrir:'Abrir', opciones:'Opciones de {n}', pista:'Deja el dedo en una casilla para moverla.', movida:'Guardado en «Mi orden»', favPon:'Poner {n} en favoritas', favQuita:'Quitar {n} de favoritas',
  anadirP:'Toca las que quieras tener en Gestal.', otra:'Añadir otra', otraP:'¿No está en la lista? Escribe su nombre y su dirección.',
  nombre:'Nombre', direccion:'Dirección de la página', direccionEj:'Por ejemplo: rtve.es', color:'Color', guardar:'Guardar', editar:'Cambiar nombre, dirección o color',
  errNombre:'Escribe un nombre.', errDir:'Escribe una dirección como rtve.es', puesta:'Añadida', listo:'Listo',
  compartir:'Compartir', quitar:'Quitar de Gestal', quitada:'{n} ya no está en Gestal', deshacer:'Deshacer', guardada:'{n} guardada', copiado:'Dirección copiada',
  grupos:'Mi menú', grupo:'Grupo', gNinguno:'Ninguno', gElige:'Toca un grupo para elegir qué apps van en él.', gApps:'Toca las apps que quieras en este grupo.', gDonde:'¿En qué grupo la pones?', gNuevo:'Crear un grupo', gMios:'Tus grupos', gIdeas:'Ideas', gElegir:'Elegir apps', gRenombra:'Cambiar el nombre', gQuitar:'Quitar este grupo', gQuitarP:'Las apps no se borran: se quedan sin grupo.', gQuitado:'Grupo «{n}» quitado', gMovido:'Grupos cambiados de sitio', gNombre:'Nombre del grupo', gCrear:'Crear', gEsta:'En el grupo', gNadaP:'Este grupo está vacío.',
  g_compras:'Compras', g_salud:'Salud',
  quitarP:'Solo se quita de aquí. La app sigue en tu dispositivo.',
  caract:'Características', cPlay:'Abrir en Google Play', cPlayP:'Ahí ves los datos de la app y puedes tocar «Desinstalar».', cBusca:'Buscar en Google Play', cBuscaP:'Si la tienes instalada, ábrela ahí y toca «Desinstalar».',
  cAjustes:'Desde los ajustes', cA1:'Abre los Ajustes del dispositivo.', cA2:'Toca «Aplicaciones».', cA3:'Busca «{n}» y tócala.', cA4:'Toca «Desinstalar».', cAjustesP:'En algunos aparatos hay que tocar antes «Administrar aplicaciones» o «Ver todas».',
  cDesins:'Para desinstalarla', cI1:'Busca el icono de «{n}» en la pantalla de inicio.', cI2:'Déjalo pulsado hasta que salga un menú.', cI3:'Toca «Eliminar app» y confírmalo.',
  personalizar:'Personalizar', letras:'Estilo de texto', le_clasica:'Clásica', le_redonda:'Redonda', le_moderna:'Moderna', le_divertida:'Divertida', le_facil:'Fácil de leer', le_mano:'A mano',
  colores:'Colores', co_fondo:'Fondo', co_botones:'Botones y casillas', co_texto:'Texto', co_nota:'El tono se ajusta un poco si hace falta, para que todo se lea bien.', co_serie:'Volver a los colores de siempre',
  col_azul:'Azul', col_verde:'Verde', col_granate:'Granate', col_morado:'Morado', col_turquesa:'Turquesa', col_gris:'Gris', col_claro:'Claro', col_ambar:'Ámbar', col_marron:'Marrón', col_auto:'Automático', col_otro:'Elegir otro color',
  idiomas:'Idiomas', info:'Qué es Gestal', queEs:'Gestal guarda enlaces a tus apps y páginas. Si la app está instalada, suele abrirse la app; si no, se abre su página. Tus apps se guardan solo en este dispositivo.',
  vozP:'¿Qué aplicación quieres abrir?', vozOigo:'Te escucho…', vozNo:'Este navegador no permite hablarle a la app. Escribe el nombre en el buscador.', vozPermiso:'No tengo permiso para usar el micrófono. Puedes escribir el nombre en el buscador.', vozNada:'No te he oído bien.', vozFalta:'No he encontrado «{n}».', vozVarias:'He encontrado varias. Toca la que quieras:', vozUna:'He encontrado:', vozOtra:'Volver a hablar',
  insBoton:'Instalar en mi tablet', insBotonM:'Instalar en mi móvil', insDibBoton:'Instalar en|mi tablet', insDibBotonM:'Instalar en|mi móvil',
  insDibMas:'Añadir a pantalla|de inicio', insDibMasI:'Añadir a pantalla|de inicio', insDibInstalar:'Instalar', insDibAnadir:'Añadir', insDibNavegador:'Abrir en el|navegador',
  insA1:'Toca los tres puntos, arriba a la derecha.', insA2:'Toca «Añadir a pantalla de inicio».', insA2n:'También puede poner «Instalar y crear acceso directo» o «Instalar aplicación».', insA3:'Toca «Instalar».',
  insP1:'Toca el botón Compartir, arriba a la derecha.', insP1m:'Toca el botón Compartir.', insP1mn:'Si no lo ves, toca antes los tres puntos.',
  insP2:'Toca «Añadir a pantalla de inicio».', insP2n:'Si no lo ves, toca antes «Ver más».', insP3:'Toca «Añadir».', insP3n:'Si sale «Abrir como app web», déjalo activado.',
  insFin:'Después verás este icono en tu tablet. Tócalo para abrir la app.', insFinM:'Después verás este icono en tu móvil. Tócalo para abrir la app.',
  insAppT:'Para instalarla, ábrela en {n}', insAppP:'Ahora estás dentro de otra app y desde aquí no se puede instalar.',
  insAbrirChrome:'Abrir en Chrome', insSiNo:'Si no se abre, sigue estos pasos:',
  insD1:'Toca los tres puntos.', insD1n:'Están en una esquina de la pantalla.', insD2:'Toca «Abrir en el navegador».', insD2n:'También puede poner «Abrir en Chrome», «Abrir en Safari» o «navegador externo».', insD3:'Allí sigue los pasos para instalarla.',
  insCopiaP:'¿No lo encuentras? Copia el enlace, abre {n} y pégalo arriba, donde se escribe la dirección.',
  insCopiar:'Copiar enlace', insCopiado:'Enlace copiado ✓ Ahora abre {n} y pégalo.', insNoCopiado:'No se ha podido copiar. Abre {n} y escribe esta dirección.', insSeguir:'Seguir sin instalar',
  insPcT:'Instalar en una tablet', insPcP:'Abre esta dirección en la tablet, con Chrome (Android) o Safari (iPad), y sigue los pasos:',
  insOfertaP:'Toca «Instalar» y vuelve a tocar «Instalar» en la ventana que aparece.', insAhoraNo:'Ahora no',
  insOtroP:'Lo más fácil es instalarla desde Chrome.',
  entendido:'Entendido', volver:'Volver'
},
en:{
  lema:'Your apps, tidy and close to hand', appNombre:'Gestal',
  dias:'Good morning', tardes:'Good afternoon', noches:'Good evening',
  buscar:'Search for an app', borrar:'Clear the search', voz:'Open an app with your voice', ajustes:'Settings', cerrar:'Close',
  todas:'All', favoritas:'Favourites', ordenar:'Sort', oNombre:'Name (A–Z)', oUso:'Most used', oNuevas:'Recently added', oMio:'My order',
  verLista:'View as list', verCuadros:'View as grid', acceso:'Quick access', accNuevo:'Add', accPon:'Choose your quick access apps', accP:'Tap the apps you want close to hand. They’re the ones with the star.', accMovido:'Quick access moved', apps:'My apps',
  anadir:'Add apps', vacioT:'You don’t have any apps here yet', vacioP:'Add the ones you use most and keep them close to hand.',
  nadaT:'There’s no app with that name', nadaP:'Try another word.', nadaF:'Tap an app’s star to keep it here.', verTodas:'View all',
  abrir:'Open', opciones:'Options for {n}', pista:'Press and hold a tile to move it.', movida:'Saved in “My order”', favPon:'Add {n} to favourites', favQuita:'Remove {n} from favourites',
  anadirP:'Tap the ones you want in Gestal.', otra:'Add another', otraP:'Not on the list? Type its name and address.',
  nombre:'Name', direccion:'Page address', direccionEj:'For example: bbc.co.uk', color:'Colour', guardar:'Save', editar:'Change name, address or colour',
  errNombre:'Type a name.', errDir:'Type an address like bbc.co.uk', puesta:'Added', listo:'Done',
  compartir:'Share', quitar:'Remove from Gestal', quitada:'{n} is no longer in Gestal', deshacer:'Undo', guardada:'{n} saved', copiado:'Address copied',
  grupos:'My menu', grupo:'Group', gNinguno:'None', gElige:'Tap a group to choose which apps go in it.', gApps:'Tap the apps you want in this group.', gDonde:'Which group should it go in?', gNuevo:'Create a group', gMios:'Your groups', gIdeas:'Ideas', gElegir:'Choose apps', gRenombra:'Change the name', gQuitar:'Remove this group', gQuitarP:'Your apps aren’t deleted: they just have no group.', gQuitado:'Group “{n}” removed', gMovido:'Groups moved', gNombre:'Group name', gCrear:'Create', gEsta:'In the group', gNadaP:'This group is empty.',
  g_compras:'Shopping', g_salud:'Health',
  quitarP:'It’s only removed from here. The app stays on your device.',
  caract:'App details', cPlay:'Open in Google Play', cPlayP:'There you can see the app’s details and tap “Uninstall”.', cBusca:'Search in Google Play', cBuscaP:'If you have it installed, open it there and tap “Uninstall”.',
  cAjustes:'From your settings', cA1:'Open your device’s Settings.', cA2:'Tap “Apps”.', cA3:'Find “{n}” and tap it.', cA4:'Tap “Uninstall”.', cAjustesP:'On some devices you first need to tap “Manage apps” or “See all”.',
  cDesins:'To uninstall it', cI1:'Find the “{n}” icon on your Home Screen.', cI2:'Press and hold it until a menu appears.', cI3:'Tap “Remove App” and confirm.',
  personalizar:'Personalise', letras:'Text style', le_clasica:'Classic', le_redonda:'Rounded', le_moderna:'Modern', le_divertida:'Playful', le_facil:'Easy to read', le_mano:'Handwritten',
  colores:'Colours', co_fondo:'Background', co_botones:'Buttons and tiles', co_texto:'Text', co_nota:'The shade is adjusted slightly if needed, so everything stays easy to read.', co_serie:'Go back to the original colours',
  col_azul:'Blue', col_verde:'Green', col_granate:'Burgundy', col_morado:'Purple', col_turquesa:'Teal', col_gris:'Grey', col_claro:'Light', col_ambar:'Amber', col_marron:'Brown', col_auto:'Automatic', col_otro:'Choose another colour',
  idiomas:'Languages', info:'What Gestal is', queEs:'Gestal keeps links to your apps and pages. If the app is installed, it usually opens the app; if not, it opens its page. Your apps are stored only on this device.',
  vozP:'Which app do you want to open?', vozOigo:'I’m listening…', vozNo:'This browser doesn’t let you talk to the app. Type the name in the search box.', vozPermiso:'I don’t have permission to use the microphone. You can type the name in the search box.', vozNada:'I didn’t hear you well.', vozFalta:'I couldn’t find “{n}”.', vozVarias:'I found several. Tap the one you want:', vozUna:'I found:', vozOtra:'Speak again',
  insBoton:'Install on my tablet', insBotonM:'Install on my phone', insDibBoton:'Install on|my tablet', insDibBotonM:'Install on|my phone',
  insDibMas:'Add to|Home Screen', insDibMasI:'Add to|Home Screen', insDibInstalar:'Install', insDibAnadir:'Add', insDibNavegador:'Open in|browser',
  insA1:'Tap the three dots at the top right.', insA2:'Tap “Add to Home screen”.', insA2n:'It may also say “Install and create shortcut” or “Install app”.', insA3:'Tap “Install”.',
  insP1:'Tap the Share button at the top right.', insP1m:'Tap the Share button.', insP1mn:'If you can’t see it, tap the three dots first.',
  insP2:'Tap “Add to Home Screen”.', insP2n:'If you can’t see it, tap “View More” first.', insP3:'Tap “Add”.', insP3n:'If you see “Open as Web App”, leave it on.',
  insFin:'You’ll then see this icon on your tablet. Tap it to open the app.', insFinM:'You’ll then see this icon on your phone. Tap it to open the app.',
  insAppT:'To install it, open it in {n}', insAppP:'You’re inside another app, and it can’t be installed from here.',
  insAbrirChrome:'Open in Chrome', insSiNo:'If it doesn’t open, follow these steps:',
  insD1:'Tap the three dots.', insD1n:'They’re in a corner of the screen.', insD2:'Tap “Open in browser”.', insD2n:'It may also say “Open in Chrome”, “Open in Safari” or “external browser”.', insD3:'Then follow the steps to install it.',
  insCopiaP:'Can’t find it? Copy the link, open {n} and paste it at the top, where the address goes.',
  insCopiar:'Copy link', insCopiado:'Link copied ✓ Now open {n} and paste it.', insNoCopiado:'It couldn’t be copied. Open {n} and type this address.', insSeguir:'Continue without installing',
  insPcT:'Install on a tablet', insPcP:'Open this address on the tablet, using Chrome (Android) or Safari (iPad), and follow the steps:',
  insOfertaP:'Tap “Install”, then tap “Install” again in the window that appears.', insAhoraNo:'Not now',
  insOtroP:'The easiest way is to install it from Chrome.',
  entendido:'Got it', volver:'Back'
}};
// Idiomas de Ajustes, en su orden: código, nombre y región (para fechas, voz y letra).
// Portugués, francés y chino están traducidos en el commit 7239335 (textos y su línea aquí); el resto de la app ya los admite.
const IDIOMAS=[['en','English','en-GB'],['es','Español','es-ES']];
const CLAVE='gestal-idioma',avisos=[];
let idioma=(()=>{try{const g=localStorage.getItem(CLAVE);if(TEXTOS[g])return g}catch(e){}
  // Sin elegir: el primero del dispositivo que esté en Gestal; si no hay ninguno, inglés
  return (navigator.languages?.length?navigator.languages:[navigator.language||'es']).map(l=>l.slice(0,2).toLowerCase()).find(l=>TEXTOS[l])||'en'})();
const region=()=>IDIOMAS.find(i=>i[0]===idioma)[2];
const t=(k,v)=>{let s=TEXTOS[idioma][k]??TEXTOS.es[k]??k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
function aplica(){
  document.documentElement.lang=region();
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll('[data-t-eti]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.tEti)));
  document.querySelectorAll('[data-t-pon]').forEach(e=>e.placeholder=t(e.dataset.tPon));
}
window.I18N={t,aplica,idiomas:IDIOMAS,get idioma(){return idioma},get region(){return region()},alCambiar:f=>avisos.push(f),
  pon(l){idioma=l;try{localStorage.setItem(CLAVE,idioma)}catch(e){}aplica();avisos.forEach(f=>f())}};
})();
