(()=>{'use strict';
 const body=document.body;if(!body||document.querySelector('[data-rep-cabecera-global]'))return;
 const host=document.createElement('div');host.setAttribute('data-rep-cabecera-global','');
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;box-sizing:border-box;position:relative;width:calc(100% - 24px);max-width:1056px;min-width:0;flex:none;grid-column:1/-1;margin:10px auto 12px;align-self:center;z-index:0;text-align:left;line-height:normal}
 *,*::before{box-sizing:border-box}.brand{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;gap:10px;min-height:85px;padding:5px 13px 5px 8px;border:1px solid #a7d1bd;border-radius:15px;background:linear-gradient(110deg,#d9f2e9 0%,#eff7e7 58%,#ffefcc 100%);color:#153e32;box-shadow:0 2px 0 #cadece;text-decoration:none;font-family:system-ui,sans-serif}
 .brand:before{content:'';position:absolute;z-index:-1;inset:0;background-image:radial-gradient(circle at 2px 2px,#8fb9a959 1.2px,transparent 1.3px);background-size:17px 17px;mask-image:linear-gradient(to left,#000,transparent 68%)}
 img{display:block;width:72px;height:72px;object-fit:contain;flex:none;filter:drop-shadow(0 2px 1px #284b3028)}.labels{display:grid;gap:4px;min-width:0}.title{display:block;font:400 clamp(24px,5.6vw,35px)/1 Georgia,serif;letter-spacing:-.055em;color:#153e32}.label{display:block;font:670 clamp(11px,2.8vw,14px)/1.15 system-ui;color:#245549}.icon{margin-left:auto;display:grid;place-items:center;flex:none;width:43px;height:43px;border:1px solid #3d745f;border-radius:50%;color:#fff;background:#205946}.icon svg{width:22px;height:22px}
 .brand:hover .label{text-decoration:underline}.brand:focus-visible{outline:3px solid #23715f;outline-offset:2px}@media(max-width:360px){.brand{gap:7px;min-height:74px;padding-right:9px}img{width:58px;height:58px}.icon{width:36px;height:36px}}@media(max-width:260px){.icon{display:none}}
 </style><a class="brand" href="1-portada.html"><img src="repasito-inicio.webp" width="72" height="72" alt=""><span class="labels"><span class="title">Repasalandia</span><span class="label"></span></span><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5m-16-.5v10h5v-5h4v5h5V10"/></svg></span></a>`;
 const label=root.querySelector('.label'),sync=()=>{label.textContent=/^(ca|va)(?:-|$)/i.test(document.documentElement.lang)?'Torna a l’inici':'Volver al inicio';};
 sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const styles=getComputedStyle(body);if(styles.display.includes('flex')&&!styles.flexDirection.startsWith('column')){
  const main=body.querySelector(':scope > main, :scope > .container, :scope > .wrap, :scope > #app');if(main){main.prepend(host);return;}}
 body.prepend(host);
})();
