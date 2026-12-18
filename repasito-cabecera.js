(()=>{'use strict';
 const body=document.body;if(!body||document.querySelector('[data-rep-cabecera-global]'))return;
 const host=document.createElement('repasito-header');host.setAttribute('data-rep-cabecera-global','');
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;box-sizing:border-box;position:relative;width:calc(100% - 24px);max-width:none;min-width:0;transform:translateX(var(--repa-offset,0px));flex:none;grid-column:1/-1;margin:10px auto 12px;align-self:center;z-index:0;text-align:left;line-height:normal}
 *,*::before{box-sizing:border-box}.brand{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;gap:10px;min-height:85px;padding:5px 13px 5px 8px;border:1px solid #a7d1bd;border-radius:15px;background:linear-gradient(110deg,#d9f2e9 0%,#eff7e7 58%,#ffefcc 100%);color:#153e32;box-shadow:0 2px 0 #cadece;text-decoration:none;font-family:system-ui,sans-serif}
 .brand:before{content:'';position:absolute;z-index:-1;inset:0;background-image:radial-gradient(circle at 2px 2px,#8fb9a959 1.2px,transparent 1.3px);background-size:17px 17px;mask-image:linear-gradient(to left,#000,transparent 68%)}
 img{display:block;width:72px;height:72px;object-fit:contain;flex:none;filter:drop-shadow(0 2px 1px #284b3028)}.labels{display:grid;gap:4px;min-width:0}.title{display:block;font:400 clamp(24px,5.6vw,35px)/1 Georgia,serif;letter-spacing:-.055em;color:#153e32}.label{display:block;font:670 clamp(11px,2.8vw,14px)/1.15 system-ui;color:#245549}.icon{margin-left:auto;display:grid;place-items:center;flex:none;width:43px;height:43px;border:1px solid #3d745f;border-radius:50%;color:#fff;background:#205946}.icon svg{width:22px;height:22px}
 .brand:hover .label{text-decoration:underline}.brand:focus-visible{outline:3px solid #23715f;outline-offset:2px}@media(max-width:360px){.brand{gap:7px;min-height:74px;padding-right:9px}img{width:58px;height:58px}.icon{width:36px;height:36px}}@media(max-width:260px){.icon{display:none}}
 </style><a class="brand" href="1-portada.html"><img src="repasito-inicio.webp" width="72" height="72" alt=""><span class="labels"><span class="title">Repasalandia</span><span class="label"></span></span><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5m-16-.5v10h5v-5h4v5h5V10"/></svg></span></a>`;
 const label=root.querySelector('.label'),sync=()=>{label.textContent=/^(ca|va)(?:-|$)/i.test(document.documentElement.lang)?'Torna a l’inici':'Volver al inicio';};
 sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const styles=getComputedStyle(body);
 if(styles.display.includes('flex')){
  if(!styles.flexDirection.startsWith('column')&&[...body.children].filter(e=>e.getClientRects().length&&getComputedStyle(e).position!=='fixed').length===1)body.style.flexDirection='column';
  if(getComputedStyle(body).flexDirection.startsWith('column')&&/center|space-/.test(styles.justifyContent))body.style.justifyContent='flex-start';
 }
 body.prepend(host);
 const main=body.querySelector('main,[role=main]')||[...body.children].find(el=>el.matches('.wrap,.container,#app,#game,#app-container,.app,.game-container,.wrapper'))||body;
 let anchor,frame=0,offset=0;
 function geometry(el,content){
  const r=el.getBoundingClientRect(),s=getComputedStyle(el),px=k=>parseFloat(s[k])||0;
  if(!content)return {left:r.left,right:r.right,width:r.width};
  const left=r.left+px('borderLeftWidth')+px('paddingLeft'),right=r.right-px('borderRightWidth')-px('paddingRight');return {left,right,width:right-left};
 }
 function visible(el,min){const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>=min&&r.height>=20&&s.visibility==='visible'&&s.position!=='fixed'&&el!==host&&!el.hidden;}
 function pick(){
  const w=geometry(main,true).width;
  const wrapper=main.matches('.book-game')?main:[...main.children].find(e=>e.matches('.book-game')&&visible(e,Math.min(w*.45,190)));
  const parent=wrapper||main, min=Math.max(145,Math.min(geometry(parent,true).width*.69,860));
  const children=[...parent.children].filter(e=>visible(e,min));
  const marked=children.find(e=>e.matches('.book-head,.book-card,.hero,.card,.game-card,.panel,.work,.studio,.box,.screen,.game-wrapper,.game-container'));
  if(marked)return{element:marked,content:false};
  const panel=children.find(e=>e.matches('section,article,div')&&!e.matches('.buttons,.toolbar,.controls,.options,.actions,.status,.toasts'));
  return panel&&panel.getBoundingClientRect().width<=geometry(parent,true).width+2?{element:panel,content:false}:{element:parent,content:true};
 }
 // Public games on the 64rem lesson template. Keep content, links and touch layouts as authored.
 if(main.matches('main#app.wrap')&&new Set(`
  1-1-vocales-y-palabras.html 1-1-vocals-i-paraules-del-cos.html 1-2-palabras-para-aprender.html 1-2-paraules-aula-i-parc.html
  1-3-amistad-entre-palabras.html 1-3-paraules-sons-i-versos.html 1-4-el-album-de-las-pequenas-historias.html 1-4-missatges-damistat.html
  10-2-la-festa-de-les-paraules.html 10-3-carteles-para-un-rio-limpio.html 10-3-el-laboratori-de-les-pistes.html 11-3-el-teatre-de-les-ombres.html
  11-3-la-llave-del-patio.html 12-3-la-veu-del-bosc.html 12-3-oficios-en-la-plaza.html 2-1-letras-y-animales.html
  2-1-lletres-a-taula.html 2-2-animales-palabras-y-vinetas.html 2-2-una-fira-de-paraules.html 2-3-paraules-amb-molt-de-gust.html
  2-3-un-patio-para-compartir.html 2-4-el-pati-dels-reptes.html 2-4-una-caja-para-dar-las-gracias.html 3-1-letras-bajo-el-agua.html
  3-1-lletres-al-parc.html 3-2-el-jardi-de-paper.html 3-2-un-taller-de-colores.html 3-3-palabras-que-echan-una-mano.html
  3-3-paraules-rimes-i-entrevistes.html 3-4-el-diari-de-les-llums.html 3-4-el-tablon-del-mercadillo.html 4-1-notas-en-el-faro.html
  4-1-un-dia-al-refugi.html 4-2-la-estacion-de-las-palabras.html 4-2-missatges-de-viatge.html 4-3-la-radio-del-cielo.html
  4-3-la-setmana-del-benestar.html 4-4-bitacora-del-tren-verde.html 4-4-el-mercat-de-lesmorzar.html 5-1-el-mercado-de-las-pistas.html
  5-1-la-cistella-de-les-paraules.html 5-2-el-jardi-de-les-llegendes.html 5-2-el-patio-de-los-juegos.html 5-3-el-periodico-de-los-recuerdos.html
  5-3-un-poble-per-descobrir.html 5-4-el-taller-de-les-segones-vides.html 5-4-una-plaza-para-el-huerto.html 6-1-la-plaza-de-las-historias.html
  6-1-passeig-pel-carrer-blau.html 6-2-la-feria-de-las-noticias.html 6-2-la-fira-dels-curiosos.html 6-3-el-taller-de-los-botones.html
  6-3-petjades-al-cami.html 6-4-el-club-de-les-histories.html 6-4-el-estudio-de-las-vinetas.html 7-2-el-taller-de-las-ideas.html
  7-2-receptes-i-versos-de-marc.html 7-3-el-jardi-de-dema.html 7-3-la-plaza-de-los-acuerdos.html 7-4-la-botiga-dels-cistells-de-colors.html
  7-4-la-redaccion-de-la-azotea.html 8-2-conversaciones-del-barrio.html 8-2-el-barri-que-cuida.html 8-3-el-mercado-de-las-preguntas.html
  8-3-noticies-de-la-marjal.html 8-4-el-barrio-en-antena.html 8-4-la-caixa-de-les-idees.html 9-2-el-concurso-de-las-noticias.html
  9-2-paraules-de-placa.html 9-3-bitacora-de-las-palabras.html 9-3-la-pista-per-a-totes-i-tots.html 9-4-el-teatro-de-la-fuente-que-canta.html
  9-4-lescenari-dels-paraigues.html el-camerino-de-les-idees.html el-circuito-de-las-pistas.html el-mapa-de-las-manos.html
  el-quiosco-de-las-vinetas.html la-galeria-de-les-persones-que-ajuden.html la-radio-del-pati.html mates-1-calculo-mental.html
  mates-1-capacidad-en-litros.html mates-1-cuentas-en-columnas.html mates-1-dias-y-calendario.html mates-1-euros-y-centimos.html
  mates-1-graficos-de-barras.html mates-1-izquierda-y-derecha.html mates-1-lineas-y-figuras.html mates-1-longitudes.html
  mates-1-masa-en-kilos.html mates-1-numeros-0-10.html mates-1-numeros-10-19.html mates-1-numeros-20-39.html
  mates-1-numeros-40-59.html mates-1-numeros-hasta-99.html mates-1-numeros-ordinales.html mates-1-operaciones-recta.html
  mates-1-orden-secuencias.html mates-1-partes-de-las-cuentas.html mates-1-problemas-suma-resta.html mates-1-reloj-y-duracion.html
  mates-1-repartos-iguales.html mates-1-sumas-con-llevadas.html mates-1-tablas-y-pictogramas.html mates-2-aproximar-decena.html
  mates-2-azar.html mates-2-calculadora.html mates-2-calendario.html mates-2-clave-robot.html
  mates-2-cuerpos-geometricos.html mates-2-dinero-y-precios.html mates-2-dobles-y-mitades.html mates-2-graficos-de-barras.html
  mates-2-lineas-y-figuras.html mates-2-medir-en-kilos.html mates-2-medir-en-litros.html mates-2-medir-longitudes.html
  mates-2-multiplicacion-y-tablas.html mates-2-numeros-100-199.html mates-2-numeros-200-399.html mates-2-numeros-400-799.html
  mates-2-numeros-800-999.html mates-2-numeros-hasta-99.html mates-2-ordinales.html mates-2-problemas-suma-resta.html
  mates-2-prueba-de-la-resta.html mates-2-reloj-y-minutos.html mates-2-repartos-iguales.html mates-2-restas-de-tres-cifras.html
  mates-2-restas-llevando.html mates-2-restas-sin-llevar.html mates-2-rutas-en-el-plano.html mates-2-simetria.html
  mates-2-sumas-de-tres-cifras.html mates-2-sumas-llevando.html mates-2-sumas-sin-llevar.html mates-2-tablas-de-datos.html
  mates-3-angulos.html mates-3-area-en-cuadricula.html mates-3-calculadora.html mates-3-capacidad.html
  mates-3-circulos.html mates-3-cuerpos-geometricos.html mates-3-dinero-y-cambio.html mates-3-dobles-y-triples.html
  mates-3-estrategias-de-multiplicacion.html mates-3-fracciones-de-colecciones.html mates-3-longitudes.html mates-3-masa-o-capacidad.html
  mates-3-masa.html mates-3-multiplicar-en-columnas.html mates-3-numeracion.html mates-3-ordinales.html
  mates-3-perimetro.html mates-3-poligonos.html mates-3-problemas-de-dos-pasos.html mates-3-rectas-y-segmentos.html
  mates-3-redondear-y-estimar.html mates-3-relojes-y-duracion.html mates-3-repartir-y-comprobar.html mates-3-simetria-y-traslacion.html
  mates-3-sumar-y-restar.html mates-3-tablas-y-productos.html mates-4-angulos.html mates-4-calendario.html
  mates-4-capacidad.html mates-4-cuerpos-geometricos.html mates-4-dinero-y-cambio.html mates-4-division-por-dos-cifras.html
  mates-4-division-por-una-cifra.html mates-4-estrategias-de-multiplicacion.html mates-4-fracciones.html mates-4-leer-decimales.html
  mates-4-longitudes.html mates-4-masa-o-capacidad.html mates-4-masa.html mates-4-numeros-grandes.html
  mates-4-numeros-romanos.html mates-4-operaciones-combinadas.html mates-4-ordinales.html mates-4-perimetro-y-area.html
  mates-4-poligonos.html mates-4-redondear-y-estimar.html mates-4-reloj-y-duracion.html mates-4-sumar-y-restar-decimales.html
  mates-4-sumar-y-restar.html
 `.trim().split(/\s+/)).has(location.pathname.split('/').pop())){
  const desktopStyle=document.createElement('style');desktopStyle.id='repa-lesson-desktop-width';desktopStyle.textContent=`@media screen and (min-width:1050px){
 main#app.wrap{width:min(92vw,78rem)}
 main#app.wrap > section.surface{max-width:none}
 main#app.wrap > section.surface .tutorial p,
 main#app.wrap > section.surface .instruction,
 main#app.wrap > section.surface .feedback{max-inline-size:72ch}
}`;document.head.append(desktopStyle);
 }
 // Public games on the book template. Other layout families keep their existing widths.
 if(new Set(`
  1-acaba-en-z-o-en-d.html 1-adverbios-en-accion.html 1-angulos-que-se-encuentran.html 1-atajos-sumar-y-restar.html
  1-comas-y-punto-y-coma.html 1-construye-el-programa.html 1-demostrativos-y-posesivos.html 1-detectives-del-relato.html
  1-dos-puntos-tres-pistas.html 1-encuentra-el-punto.html 1-escribe-para-cada-situacion.html 1-familias-y-campos.html
  1-fracciones-leer-y-comparar.html 1-la-h-por-dentro.html 1-la-h-que-no-suena.html 1-laboratorio-de-enunciados.html
  1-mismas-partes.html 1-multiplica-por-columnas.html 1-numerales-e-indefinidos.html 1-poesia-ritmo-y-rima.html
  1-pronombres-en-su-sitio.html 1-sintagma-nominal.html 1-textos-que-informan.html 1-tiempo-de-los-verbos.html
  1-tres-retos-con-datos.html 1-una-c-o-dos.html 1-verbo-pieza-a-pieza.html 1-verbos-regulares-e-irregulares.html
  2-areas-en-planos-y-recortes.html 2-atajos-multiplicar-y-dividir.html 2-cinco-tipos-de-graficos.html 2-de-la-lectura-a-la-presentacion.html
  2-del-reloj-al-horario.html 2-divide-con-decimales.html 2-division-dos-cifras.html 2-entre-vinetas-y-bambalinas.html
  2-generos-y-medida-del-verso.html 2-hiatos-y-diptongos.html 2-investiga-y-cuenta.html 2-laboratorio-de-soluciones.html
  2-numeros-grandes.html 2-porcentajes-en-accion.html 2-preposiciones-y-conjunciones.html 2-programa-paso-a-paso.html
  2-refleja-y-desplaza.html 2-reto-de-la-ll.html 2-trazos-en-la-circunferencia.html 2-una-lengua-para-presentar.html
  2-verbos-deseos-ordenes-y-hechos.html 3-division-tres-cifras.html 3-piensa-antes-de-compartir.html 3-problemas-paso-a-paso.html
  3-rayas-comillas-y-parentesis.html analisis-morfologico.html diptongos-triptongos.html el-cuaderno-del-observatorio.html
  el-diario-del-banco-rojo.html el-estudio-del-microfono-verde.html el-jardi-dels-versos-menuts.html el-laboratorio-de-las-preguntas.html
  el-mirador-de-les-histories-propies.html el-mural-del-fondo-azul.html el-pati-de-les-veus-diverses.html el-tablon-de-las-buenas-razones.html
  el-taller-del-riu-que-sona.html el-taller-dels-missatges-perduts.html el-taulell-de-les-pistes-clares.html l-observatori-de-les-veus.html
  la-biblioteca-de-les-petjades.html la-cabina-de-las-historias.html la-cocina-de-las-palabras.html la-fabrica-de-voces-y-recuerdos.html
  la-imprenta-de-medianoche.html la-pista-de-les-paraules.html la-placa-dels-cartells-que-ajuden.html la-redaccio-del-cel-canviant.html
  la-redaccio-del-rellotge.html la-sala-de-los-avisos-raros.html la-ultima-fila-cuenta.html mates-5-area-del-circulo.html
  mates-5-areas-de-poligonos.html mates-5-areas-y-recortes.html mates-5-azar-y-frecuencia.html mates-5-capacidad-en-decimales.html
  mates-5-circulos-y-rectas.html mates-5-clasificar-poligonos.html mates-5-comparar-medidas.html mates-5-convertir-capacidad.html
  mates-5-convertir-longitudes.html mates-5-convertir-masa.html mates-5-convertir-superficie.html mates-5-decimales-lectura-y-comparacion.html
  mates-5-equivalencias-y-mixtos.html mates-5-fracciones-en-decimales.html mates-5-frecuencias-media-y-moda.html mates-5-grandes-unidades-de-masa.html
  mates-5-media-y-moda.html mates-5-medir-angulos.html mates-5-porcentajes-y-fracciones.html mates-5-precios-decimales.html
  mates-5-probabilidad-como-fraccion.html mates-5-problemas-de-medidas.html mates-5-productos-decimales.html mates-5-redondea-decimales.html
  mates-5-registros-y-estimaciones.html mates-5-suma-resta-decimales.html mates-5-suma-resta-fracciones.html mates-5-tiempo-y-cronometro.html
  mates-5-viajes-y-tiempo.html mates-6-angulos-sexagesimales.html mates-6-caras-aristas-y-vertices.html mates-6-circunferencia-y-circulo.html
  mates-6-comparar-y-redondear-decimales.html mates-6-criterios-de-divisibilidad.html mates-6-dividir-decimales.html mates-6-escalas-en-planos.html
  mates-6-figuras-a-escala.html mates-6-fraccion-a-decimal.html mates-6-fracciones-y-mixtos.html mates-6-mcm-y-mcd.html
  mates-6-media-mediana-moda-y-rango.html mates-6-medidas-de-capacidad.html mates-6-medidas-de-longitud.html mates-6-multiplicar-decimales.html
  mates-6-numeros-enteros.html mates-6-numeros-grandes.html mates-6-numeros-romanos.html mates-6-operaciones-con-fracciones.html
  mates-6-operar-con-enteros.html mates-6-perimetro-y-areas-planas.html mates-6-porcentajes.html mates-6-potencias-y-cuadrados.html
  mates-6-primos-y-compuestos.html mates-6-probabilidad.html mates-6-proporcionalidad.html mates-6-sumar-y-restar-decimales.html
  mates-6-superficie-de-cuerpos.html mates-6-traslacion-simetria-y-giro.html mates-6-unidades-de-superficie.html mates-6-variables-y-frecuencias.html
  mates-6-volumen-de-cuerpos.html mates-6-volumen-y-capacidad.html sustantivo-adjetivo.html
 `.trim().split(/\s+/)).has(location.pathname.split('/').pop())){
  const bookStyle=document.createElement('style');bookStyle.id='repa-book-desktop-width';bookStyle.textContent=`@media screen and (min-width:1050px){
 body .book-game{max-width:min(92vw,78rem)}
 body > .book-game:has(.book-card){width:min(100%,92vw,78rem);box-sizing:border-box}
 body .book-game .book-reading,
 body .book-game .book-lesson p{max-inline-size:76ch}
}`;document.head.append(bookStyle);
 }
 // Width only, on the audited desktop layouts of these older games.
 const legacyLayouts={
  "1-operaciones-combinadas.html":"body > #app.wrap{max-width:min(92vw,72rem)}",
  "analisis-morfologico.html":"body > .wrap{max-width:min(92vw,72rem)}",
  "aproximaciones.html":"body > .container{max-width:min(92vw,72rem)}",
  "calculo-mental.html":"body > .wrap{max-width:min(92vw,68rem);width:min(92vw,68rem)}",
  "desafio-articulos.html":"body > main > .max-w-4xl,body > .book-game:has(.book-card){max-width:min(92vw,71rem)}body > .book-game:has(.book-card){width:min(100%,92vw,71rem);box-sizing:border-box}",
  "detectives-de-mayusculas.html":"body > main:has(.work){max-width:min(92vw,72rem);width:min(92vw,72rem)}",
  "diptongos-triptongos.html":"body > main#app:not([hidden]){max-width:min(92vw,72rem)}",
  "divisores.html":"body > main#app{max-width:min(92vw,72rem)}",
  "escape-room-t3.html":"body > main#app{max-width:min(92vw,72rem)}",
  "estimaciones.html":"body > main{max-width:min(92vw,69rem)}",
  "la-casa-de-las-vocales.html":"body > main.app{max-width:min(92vw,70rem)}",
  "la-casa-de-les-vocals.html":"body > main.app{max-width:min(92vw,70rem)}",
  "laberint-paraules.html":"body > main > #screen-start,body > main > #screen-game{max-width:min(92vw,68rem)}",
  "lexema-morfema.html":"body > .container{max-width:min(92vw,72rem)}",
  "mates-5-calcula-potencias.html":"body > .container{max-width:min(92vw,72rem)}",
  "mates-5-criterios-de-divisibilidad.html":"body > #app.wrap{max-width:min(92vw,72rem)}",
  "mates-5-mcm-y-mcd.html":"body > #app.wrap{max-width:min(92vw,72rem)}",
  "mates-5-multiplicaciones-por-tres-cifras.html":"body > .container{max-width:min(92vw,72rem)}",
  "mates-5-multiplicar-con-graficos.html":"body > .container{max-width:min(92vw,72rem)}",
  "mates-5-practica-divisores.html":"body > main:has(#game){max-width:min(92vw,71rem)}",
  "mates-5-practica-multiplos.html":"body > main:has(#game){max-width:min(92vw,71rem)}",
  "mates-5-primos-y-compuestos.html":"body > #app.wrap{max-width:min(92vw,72rem)}",
  "mates-5-repaso-multiplos-y-divisores.html":"body > main:has(#game){max-width:min(92vw,71rem)}",
  "mision-gramatica.html":"body > #app-container{max-width:min(92vw,72rem)}",
  "multiplos.html":"body > .wrap{max-width:min(92vw,72rem)}",
  "palabras-simples-y-compuestas.html":"body > .wrap{max-width:min(92vw,72rem)}",
  "sinonimos-y-antonimos.html":"body > main:has(.work){max-width:min(92vw,72rem);width:min(92vw,72rem)}",
  "sinonims-i-antonims.html":"body > main.work{max-width:min(92vw,72rem);width:min(92vw,72rem)}",
  "super-potencias.html":"body > main.max-w-2xl.w-full:has(> #screen-home){max-width:min(92vw,67rem)}",
  "sustantivo-adjetivo.html":"body > main#app:not([hidden]){max-width:min(92vw,72rem)}",
  "tablas-de-multiplicar.html":"body > main:has(#game){max-width:min(92vw,71rem)}",
 };
 const legacyPage=location.pathname.split('/').pop();
 if(Object.hasOwn(legacyLayouts,legacyPage)){
  const legacyStyle=document.createElement('style');legacyStyle.id='repa-legacy-desktop-width';
  legacyStyle.textContent='@media screen and (min-width:1050px){'+legacyLayouts[legacyPage]+'}';document.head.append(legacyStyle);
 }
 const observer=new ResizeObserver(queue);observer.observe(main);
 function fit(){
  frame=0;const target=pick(),e=target.element;
  if(e!==anchor){if(anchor&&anchor!==main)observer.unobserve(anchor);anchor=e;if(anchor!==main)observer.observe(anchor);}
  const r=geometry(e,target.content),vw=document.documentElement.clientWidth,left=Math.max(0,r.left),right=Math.min(vw,r.right);
  if(right-left<120)return;
  const width=(right-left)+'px';if(host.style.width!==width)host.style.width=width;
  const bannerRect=host.getBoundingClientRect();
  const nativeLeft=bannerRect.left-offset;
  // Variants that pin the banner at 940px can override the measured game width.
  const overruled=(vw>=900||left+bannerRect.width>vw+1)&&Math.abs(bannerRect.width-(right-left))>1&&
   getComputedStyle(host).maxWidth==='940px'&&body.querySelector(':scope > #repa-game-language');
  const alignedLeft=overruled?(vw-bannerRect.width)/2:left;
  const next=alignedLeft-nativeLeft;
  if(Math.abs(next-offset)>.01){offset=next;host.style.setProperty('--repa-offset',offset+'px');}
 }
 function queue(){if(!frame)frame=requestAnimationFrame(fit);}
 window.addEventListener('resize',queue,{passive:true});document.addEventListener('click',queue,true);document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')queue();},true);
 fit();
})();
