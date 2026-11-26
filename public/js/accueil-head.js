/* BLOOM Accueil : logo géant du footer, fleur ASCII pilotée au scroll, titres des quatre verbes, image des engagements */
document.addEventListener("DOMContentLoaded",function(){var d=document,P=d.querySelector(".h-page");if(!P)return;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
/* logo géant : touche les bords gauche et droit de l'écran, quelle que soit la marge de la page */
var g=d.querySelector(".h-foot-giant");
function fg(){if(!g)return;var k=(P.getBoundingClientRect().width/P.offsetWidth)||1;g.style.maxWidth="none";g.style.marginLeft="0px";g.style.width=P.offsetWidth+"px";g.style.marginLeft=(-g.getBoundingClientRect().left/k)+"px"}
var ft;addEventListener("resize",function(){clearTimeout(ft);ft=setTimeout(fg,60)});addEventListener("load",fg);fg();
/* fleur ASCII à droite de l'encart (même moteur que Home - Animation). INK = couleur de la fleur pour chaque étape (teintes du carré, éclaircies pour rester lisibles sur le bleu nuit) */
var il=d.querySelector(".h-illus"),pin=d.querySelector("[data-pin]"),bl=null,INK=["#2fb8c8","#4f86d6","#8a78d8","#f29161"],cur=[47,184,200],traf=0;
if(il&&window.BloomASCII){var a=d.createElement("div");a.className="h-ascii";a.dataset.src=(window.BLOOM_BASE||"")+"/media/bloom-atlas.webp";a.dataset.ink=INK[0];a.dataset.bg="transparent";a.dataset.cell="6";a.dataset.fit="cover";a.dataset.duration="7";il.appendChild(a);try{bl=window.BloomASCII.init(a)}catch(e){a.remove();bl=null}}
/* éclosion pilotée par le scroll à travers les quatre étapes (pleine éclosion à 85 % du parcours) ; en boucle automatique quand l'écran n'est pas épinglé */
if(bl&&bl.gl&&pin){var orig=bl._progress;bl._progress=function(t){var st=pin.firstElementChild,pr=pin.getBoundingClientRect(),sr=st.getBoundingClientRect(),tot=pr.height-sr.height;if(this.reduced||tot<40){this.o.mode="auto";return orig.call(this,t)}this.o.mode="scroll";return Math.max(0,Math.min(1,(sr.top-pr.top)/tot/.85))*119}}
function hx(c){return"#"+c.map(function(v){return("0"+Math.round(v).toString(16)).slice(-2)}).join("")}
function tint(i){if(!bl||!bl.gl)return;var h=INK[i]||INK[0],n=parseInt(h.slice(1),16),to=[n>>16&255,n>>8&255,n&255],fr=cur.slice(),t0=performance.now();cancelAnimationFrame(traf);if(RM){cur=to;bl.set({ink:h});return}(function f(t){var p=Math.min(1,Math.max(0,(t-t0)/700));cur=fr.map(function(v,j){return v+(to[j]-v)*p});bl.set({ink:hx(cur)});if(p<1)traf=requestAnimationFrame(f)})(t0)}
/* à chaque changement d'étape : la fleur prend la couleur de l'étape et les lettres du titre montent une à une */
[].slice.call(d.querySelectorAll("[data-step]")).forEach(function(s,i){var t=s.querySelector(".h-step-title"),x=s.querySelector(".h-step-text"),cs=[],was=false;
if(t&&t.animate&&!RM){var tx=t.textContent,m=d.createElement("span"),sr=d.createElement("span");sr.className="h-sr";sr.textContent=tx;m.className="h-tmask";m.setAttribute("aria-hidden","true");
Array.from(tx).forEach(function(c){var e=d.createElement("span");e.className="h-tch";e.textContent=c===" "?" ":c;m.appendChild(e);cs.push(e)});
t.textContent="";t.appendChild(sr);t.appendChild(m)}
function play(){cs.forEach(function(e,j){e.animate([{transform:"translate3d(0,110%,0)"},{transform:"none"}],{duration:900,delay:60+j*26,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})});
if(x)x.animate([{opacity:0,transform:"translate3d(0,12px,0)"},{opacity:1,transform:"none"}],{duration:700,delay:320,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})}
function chk(){var on=s.style.opacity==="1";if(on&&!was){tint(i);if(cs.length)play()}was=on}
new MutationObserver(chk).observe(s,{attributes:true,attributeFilter:["style"]});chk()});
/* nos engagements : l'image suit l'engagement déplié ([data-timg] 0 à 3, dans l'ordre de l'accordéon) */
var tv=d.querySelector(".h-trust-visual"),ti=tv?[].slice.call(tv.querySelectorAll("[data-timg]")).sort(function(p,q){return p.getAttribute("data-timg")-q.getAttribute("data-timg")}):[],hs=[].slice.call(d.querySelectorAll(".h-trust [data-acc-head]")),tt;
function timg(){var k=-1;hs.forEach(function(h,i){if(h.getAttribute("aria-expanded")==="true")k=i});if(k<0||!ti[k])return;clearTimeout(tt);
ti.forEach(function(m,i){if(!i)return;if(i===k){m.style.zIndex=3;m.style.opacity=1}else{m.style.zIndex=2;if(k===0)m.style.opacity=0}});
if(k>0)tt=setTimeout(function(){ti.forEach(function(m,i){if(i&&i!==k)m.style.opacity=0})},950)}
if(ti.length>1){hs.forEach(function(h){new MutationObserver(timg).observe(h,{attributes:true,attributeFilter:["aria-expanded"]})});timg()}
});
