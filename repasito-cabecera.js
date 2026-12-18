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
