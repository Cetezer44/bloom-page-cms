/* BLOOM Accueil : écrans épinglés (constat, 4 verbes, nos solutions), sliders, accordéon, sélecteur de secteur, curseur « Lire », fondu des fonds clairs/sombres, curseur animé */
(function(){"use strict";
var d=document,P=d.querySelector(".h-page");if(!P)return;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function $$(s,c){return [].slice.call((c||d).querySelectorAll(s))}
function act(el,fn){if(!el)return;el.addEventListener("click",function(e){e.preventDefault();fn(e)});el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fn(e)}})}
/* rapport entre pixels écran et pixels de mise en page (mise à l'échelle grand écran) */
function K(){var w=P.offsetWidth;return w?(P.getBoundingClientRect().width/w)||1:1}
/* navigation : se retire en descendant, revient en remontant */
var nav=d.querySelector("[data-nav]"),ly=0;
addEventListener("scroll",function(){var y=window.scrollY||0;if(nav)nav.classList.toggle("is-hidden",y>ly&&y>600);ly=y},{passive:true});
/* sliders. Dans la section « Nos solutions » (.h-sol), au-dessus de 991 px : la section est allongée de la course horizontale, le bloc reste épinglé et le scroll vertical fait défiler les cartes ; le scroll vertical reprend après la dernière carte. Flèches et glisser déplacent alors le scroll. */
$$("[data-slider]").forEach(function(w){var tr=w.querySelector("[data-slider-track]");if(!tr)return;
var cards=[].slice.call(tr.children),n=cards.length,i=0,cnt=w.querySelector("[data-slider-count]"),fill=w.querySelector("[data-slider-fill]"),pv=w.querySelector("[data-slider-prev]"),nx=w.querySelector("[data-slider-next]"),sl=tr.parentNode,sec=w.closest(".h-sol"),pinOn=false,ext=0,stp=0;
function lim(){return Math.max(0,tr.scrollWidth-sl.clientWidth)}
function mx(){var L=lim(),k=0;while(k<n-1&&cards[k].offsetLeft<L-1)k++;return k}
function two(v){return("0"+v).slice(-2)}
function ui(){var M=mx();if(cnt)cnt.textContent=two(i+1)+" / "+two(M+1);if(fill)fill.style.transform="scaleX("+((i+1)/(M+1))+")";if(pv)pv.style.opacity=i===0?.35:1;if(nx)nx.style.opacity=i===M?.35:1}
function ptp(){return parseFloat(getComputedStyle(sec).paddingTop)||0}
function go(k){var M=mx();i=Math.max(0,Math.min(M,k));var x=Math.min(cards[i].offsetLeft,lim());
if(pinOn){var z=K();window.scrollTo({top:sec.getBoundingClientRect().top+(window.scrollY||0)-(stp-ptp())*z+x*z,behavior:RM?"auto":"smooth"});return}
tr.style.transform="translate3d("+(-x)+"px,0,0)";ui()}
function play(){if(!sec)return;sec.style.height="";sec.style.overflow="";w.style.position="";w.style.top="";tr.style.transition="";pinOn=false;if(innerWidth<992||RM||lim()<=0)return;
var vh=innerHeight/K(),nat=sec.offsetHeight;stp=Math.min(110,vh-(sl.offsetTop+sl.offsetHeight)-24);ext=lim();sec.style.overflow="clip";sec.style.height=(nat+ext)+"px";w.style.position="sticky";w.style.top=stp+"px";tr.style.transition="transform .5s cubic-bezier(.16,1,.3,1)";pinOn=true}
function sup(){if(!pinOn)return;var z=K(),p=Math.max(0,Math.min(1,((stp-ptp())*z-sec.getBoundingClientRect().top)/Math.max(1,ext*z))),L=lim(),x=p*L,M=mx(),j=0;while(j<M&&cards[j+1].offsetLeft<=x+2)j++;if(x>=L-2)j=M;i=j;tr.style.transform="translate3d("+(-x)+"px,0,0)";ui()}
act(pv,function(){go(i-1)});act(nx,function(){go(i+1)});
var sx=null,moved=false;
tr.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button!==0)return;sx=e.clientX;moved=false});
addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){moved=true;go(i+(dx<0?1:-1))}});
addEventListener("pointercancel",function(){sx=null});
tr.addEventListener("click",function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
tr.addEventListener("dragstart",function(e){e.preventDefault()});
function lay(){play();if(pinOn)sup();else go(i)}
var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(lay,150)});
if(sec){addEventListener("scroll",sup,{passive:true});addEventListener("load",function(){lay();if(window.ScrollTrigger&&ScrollTrigger.refresh)ScrollTrigger.refresh()})}
lay()});
/* onglets segmentés : actifs dès que des panneaux [data-seg-panel] existent */
$$(".h-segs").forEach(function(g){var s=$$("[data-seg]",g),ps=$$("[data-seg-panel]",g.closest("[data-slider]")||d);if(!ps.length)return;
s.forEach(function(b,k){act(b,function(){s.forEach(function(x,j){var a=j===k;x.style.backgroundColor=a?"#14103a":"transparent";x.style.color=a?"#fff":"#14103a";x.setAttribute("aria-selected",a)});ps.forEach(function(p,j){p.style.display=j===k?"":"none"})})})});
/* accordéon */
$$("[data-acc]").forEach(function(a){var its=$$("[data-acc-item]",a);
function set(it,o,inst){var p=it.querySelector("[data-acc-panel]"),v=it.querySelector("[data-acc-v]"),h=it.querySelector("[data-acc-head]");if(inst)p.style.transition="none";p.style.height=o?p.scrollHeight+"px":"0px";if(inst){p.offsetHeight;p.style.transition=""}if(v)v.style.transform=o?"scaleY(0)":"none";h.setAttribute("aria-expanded",o);it._o=o}
its.forEach(function(it,k){set(it,k===0,true);act(it.querySelector("[data-acc-head]"),function(){var o=!it._o;its.forEach(function(x){set(x,x===it?o:false)})})})});
/* sélecteur de secteur */
$$("[data-picker]").forEach(function(w){var cs=$$("[data-chip]",w),b=w.querySelector("[data-xbody]"),nm=w.querySelector("[data-xname]"),rl=w.querySelector("[data-xrole]"),kk=w.querySelector("[data-xk]");if(!b)return;
function on(c){cs.forEach(function(x){var a=x===c;x.style.backgroundColor=a?"#fff":"transparent";x.style.color=a?"#14103a":"#fff";x.style.boxShadow=a?"inset 0 0 0 1px #fff":"inset 0 0 0 1px rgba(255,255,255,.3)";x.setAttribute("aria-pressed",a)});
b.style.opacity=0;b.style.transform="translate3d(0,8px,0)";setTimeout(function(){nm.textContent=c.getAttribute("data-name");rl.textContent=c.textContent;kk.textContent=c.getAttribute("data-k");b.style.opacity=1;b.style.transform="none"},RM?0:260)}
cs.forEach(function(c){act(c,function(){on(c)})})});
/* chapitres de la démo */
var cf=d.querySelector("[data-chap-fill]"),chs=$$("[data-chap]"),pl=d.querySelector("[data-player]");
if(cf&&chs.length){chs[0].style.opacity=1;chs.forEach(function(c,k){c.addEventListener("pointerenter",function(){chs.forEach(function(x,j){x.style.opacity=j===k?1:.6});cf.style.transform="scaleX("+(k*.25+.187)+")"})});
if(pl)pl.addEventListener("pointerleave",function(){chs.forEach(function(x,j){x.style.opacity=j===0?1:""});cf.style.transform=""})}
/* curseur « Lire » */
var cur=d.querySelector("[data-cursor]"),li=d.querySelector("[data-list]");
if(cur&&li&&!RM&&matchMedia("(pointer:fine)").matches){var tx=0,ty=0,cx=0,cy=0,on=false,raf=null;
function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.setProperty("--x",cx+"px");cur.style.setProperty("--y",cy+"px");raf=(on||Math.abs(tx-cx)>.5||Math.abs(ty-cy)>.5)?requestAnimationFrame(loop):null}
li.addEventListener("pointermove",function(e){var k=K();tx=e.clientX/k+34;ty=e.clientY/k+34;if(!on){on=true;cx=tx;cy=ty;cur.style.opacity=1;cur.style.setProperty("--s",1)}if(!raf)raf=requestAnimationFrame(loop)});
li.addEventListener("pointerleave",function(){on=false;cur.style.opacity=0;cur.style.setProperty("--s",.4)})}
/* écran épinglé : le constat (3 chiffres pilotés au scroll, la tuile active s'agrandit et l'image change) */
var cp=d.querySelector("[data-cpin]");
if(cp){var cst=cp.querySelector("[data-cpin-st]"),cs3=$$("[data-cstat]",cp),ci3=$$("[data-cimg]",cp),cn=-1,ctop=0,cex=0;
ci3.forEach(function(m){m.style.transition="opacity .9s ease"});
function cwide(){return innerWidth>991&&!RM}
function cshow(k){if(k===cn)return;cn=k;cs3.forEach(function(s,j){s.style.marginLeft=(j===k&&cwide())?"-102px":"";s.style.zIndex=j===k?3:""});ci3.forEach(function(m,j){m.style.opacity=j<=k?1:0})}
function clay(){if(!cst)return;cp.style.height="";cst.style.position="";cst.style.top="";cex=0;if(!cwide()){var k0=cn<0?0:cn;cn=-1;cshow(k0);return}
var k=K(),vh=innerHeight/k,sh=cst.offsetHeight,nat=cp.offsetHeight;ctop=Math.min(110,vh-sh-40);cex=vh*1.4;cp.style.height=(nat+cex)+"px";cst.style.position="sticky";cst.style.top=ctop+"px"}
function cupd(){if(!cex){if(cn<0)cshow(0);return}var k=K(),r=cp.getBoundingClientRect(),pt=parseFloat(getComputedStyle(cp).paddingTop)||0,p=((ctop-pt)*k-r.top)/(cex*k);cshow(Math.max(0,Math.min(2,Math.floor(p*3))))}
cs3.forEach(function(s,j){act(s,function(){if(!cex){cshow(j);return}var k=K(),pt=parseFloat(getComputedStyle(cp).paddingTop)||0,y=cp.getBoundingClientRect().top+(window.scrollY||0)-(ctop-pt)*k+cex*k*(j+.5)/3;window.scrollTo({top:y,behavior:RM?"auto":"smooth"})})});
var crt;function call(){clay();cupd();if(window.ScrollTrigger&&ScrollTrigger.refresh)ScrollTrigger.refresh()}
addEventListener("scroll",cupd,{passive:true});addEventListener("resize",function(){clearTimeout(crt);crt=setTimeout(call,120)});addEventListener("load",call);clay();cupd()}
/* écran épinglé : quatre verbes */
var pin=d.querySelector("[data-pin]");
if(pin){var st=pin.firstElementChild,steps=$$("[data-step]",pin),tabs=$$("[data-pin-tab]",pin),bars=$$("[data-pin-bar]",pin),segs=$$("[data-pin-seg]",pin),panel=pin.querySelector("[data-panel]"),pc=pin.querySelector("[data-pin-count]"),lk=pin.querySelector("[data-pin-link]"),img=pin.querySelector("[data-pin-img]"),
C=["#269cae","#20539f","#382872","#f29161"],T=["#fff","#fff","#fff","#14103a"],N=tabs.map(function(t,j){var h=t.querySelector(".h-tab4-head");return(h&&h.textContent.trim())||["Comprendre","Prédire","Recommander","Agir"][j]}),now=-1;
function show(k){if(k===now)return;now=k;steps.forEach(function(s,j){s.style.opacity=j===k?1:0;s.style.transform=j===k?"none":"translate3d(0,"+(j<k?-14:14)+"px,0)"});
if(panel){panel.style.backgroundColor=C[k];panel.style.color=T[k]}
segs.forEach(function(s,j){s.style.width=j===k?"40px":"10px";s.style.opacity=j===k?1:.45});
tabs.forEach(function(t,j){var h=t.querySelector(".h-tab4-head");if(h)h.style.opacity=j===k?1:.6});
if(pc)pc.textContent="0"+(k+1)+" / 04";if(lk){lk.textContent="Découvrir "+N[k];var ic=lk.nextElementSibling;if(ic)ic.style.filter=k===3?"brightness(0)":""}
if(img)img.style.transform="scale("+(1+k*.06)+") rotate("+(k*4)+"deg)"}
/* épinglé dès 600 px de hauteur utile ; si le bloc dépasse, le panneau reste entier en haut et le bas des onglets peut sortir de l'écran */
function pvh(){return innerHeight/K()}
function ptop(){var t=pvh()-st.offsetHeight-24;return t>=24?Math.min(100,t):24}
function pinned(){return innerWidth>991&&pvh()>=600}
function upd(){if(!pinned()){pin.style.height="auto";st.style.position="static";if(now<0)show(0);bars.forEach(function(b,j){b.style.transform="scaleX("+(j===now?1:0)+")"});return}
pin.style.height="";st.style.position="";var z=K(),tp=ptop();st.style.top=tp+"px";var r=pin.getBoundingClientRect(),tot=(pin.offsetHeight-st.offsetHeight)*z,p=Math.max(0,Math.min(.9999,(tp*z-r.top)/Math.max(1,tot))),f=p*4,k=Math.floor(f);show(k);bars.forEach(function(b,j){b.style.transform="scaleX("+(j===k?Math.max(.06,f-k):0)+")"})}
tabs.forEach(function(t,k){act(t,function(){if(!pinned()){show(k);upd();return}var z=K(),tot=(pin.offsetHeight-st.offsetHeight)*z,y=pin.getBoundingClientRect().top+(window.scrollY||0)-ptop()*z+tot*(k+.4)/4;window.scrollTo({top:y,behavior:RM?"auto":"smooth"})})});
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd()}
/* fondu entre fonds clairs et sombres : les sections sombres deviennent transparentes et c'est le fond de la page qui passe du clair au sombre quand la section traverse le milieu de l'écran. Sans ce script, chaque section garde simplement son fond. */
(function(){var secs=[].slice.call(P.children).filter(function(c){return c.offsetHeight>0&&getComputedStyle(c).position!=="fixed"}),base=getComputedStyle(P).backgroundColor,
cols=secs.map(function(s){var m=getComputedStyle(s).backgroundColor.match(/[\d.]+/g)||[];if(m.length<3||(m.length>3&&+m[3]===0))return null;return(.299*m[0]+.587*m[1]+.114*m[2])<90?"rgb("+m[0]+","+m[1]+","+m[2]+")":null});
if(!cols.some(Boolean))return;
secs.forEach(function(s,i){if(cols[i])s.style.backgroundColor="transparent"});
P.style.transition=RM?"none":"background-color .8s cubic-bezier(.4,0,.2,1)";
var now="";function bg(){var y=innerHeight*.55,c=base;for(var i=0;i<secs.length;i++){var r=secs[i].getBoundingClientRect();if(r.top<=y&&r.bottom>y){c=cols[i]||base;break}}if(c!==now){now=c;P.style.backgroundColor=c}}
addEventListener("scroll",bg,{passive:true});addEventListener("resize",bg);addEventListener("load",bg);bg()})();
/* curseur animé : un élément suit la souris ; is-link sur un élément cliquable (le rond grandit), is-d / is-m selon le fond réellement survolé, masqué sur les sliders (main native) */
if(window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches){(function(){
var hc=d.createElement("div"),SEL="a,[role=button],[role=tab],[data-chip],[data-cstat],[data-seg],[data-acc-head],[data-pin-tab],[data-slider-prev],[data-slider-next],[data-chap]",ct=null,cq=0,px=-100,py=-100;
hc.className="hcur";hc.setAttribute("aria-hidden","true");hc.innerHTML='<i class="hcur-r"></i><i class="hcur-d"></i><i class="hcur-p"></i>';d.body.appendChild(hc);d.documentElement.classList.add("hcur-js");
function bgl(e){for(;e&&e.nodeType===1;e=e.parentElement){var m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&m.length>2&&(m.length<4||+m[3]>.5))return .299*m[0]+.587*m[1]+.114*m[2]}return 255}
function cset(){cq=0;if(!ct||!ct.closest){hc.classList.remove("is-on");return}var l=bgl(ct);hc.classList.toggle("is-on",P.contains(ct)&&!ct.closest("[data-slider-track]"));hc.classList.toggle("is-link",!!ct.closest(SEL));hc.classList.toggle("is-d",l<110);hc.classList.toggle("is-m",l<200)}
d.addEventListener("pointermove",function(e){if(e.pointerType&&e.pointerType!=="mouse")return;px=e.clientX;py=e.clientY;hc.style.setProperty("--cx",px+"px");hc.style.setProperty("--cy",py+"px");ct=e.target;if(!cq)cq=requestAnimationFrame(cset)},{passive:true});
addEventListener("scroll",function(){if(px<0||cq)return;ct=d.elementFromPoint(px,py);cq=requestAnimationFrame(cset)},{passive:true});
d.documentElement.addEventListener("mouseleave",function(){hc.classList.remove("is-on")});
})()}
})();
