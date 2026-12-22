
var REDUCE=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var FINE=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
function mountClip(v){if(!v)return;v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.playsInline=true;if(!v.getAttribute("src")){v.src=v.getAttribute("data-clip");v.addEventListener("playing",function(){v.classList.add("on")},{once:true});v.addEventListener("error",function(){v.remove()},{once:true})}var p=v.play();if(p&&p.catch)p.catch(function(){var r=function(){removeEventListener("pointerdown",r,true);removeEventListener("scroll",r,true);removeEventListener("keydown",r,true);if(v.isConnected){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})}};addEventListener("pointerdown",r,true);addEventListener("scroll",r,true);addEventListener("keydown",r,true)})}
function stopClip(v){if(v){try{v.pause()}catch(e){}}}
var E1="cubic-bezier(.4,0,.2,1)",E2="cubic-bezier(.395,0,.1,1)",E3="cubic-bezier(.4,0,.1,1)";
function heroInit(){
  var hv=document.getElementById("hv");if(!hv)return;
  var sl=[].slice.call(hv.querySelectorAll(".hs")),cur=0,busy=false,T=null,n=sl.length;
  var roll=document.getElementById("rollNums");
  function rollTo(i){if(roll)roll.style.transform="translateY("+(-100*i/n)+"%)"}
  function sched(ms){clearTimeout(T);if(n>1)T=setTimeout(function(){go("next")},ms)}
  mountClip(sl[0].querySelector("video"));
  function go(dir,to){
    if(busy)return;var nx=to!=null?to:(dir==="next"?(cur+1)%n:(cur-1+n)%n);if(nx===cur)return;busy=true;
    var o=sl[cur],m=sl[nx],up=dir!=="prev";
    o.classList.add("out");o.classList.remove("cur");m.classList.add("in");m.removeAttribute("aria-hidden");o.setAttribute("aria-hidden","true");
    mountClip(m.querySelector("video"));
    var a=[],opt=function(d,de,e){return{duration:REDUCE?1:d,delay:REDUCE?0:de,easing:e,fill:"both"}};
    if(o.animate){
      a.push(o.querySelector(".fig").animate([{transform:"scale(1)"},{transform:"scale(1.25)"}],opt(1200,0,E1)));
      a.push(o.querySelector(".hsin").animate([{transform:"scale(1)"},{transform:"scale(.5)"}],opt(1200,15,E1)));
      a.push(o.querySelector(".hsimg").animate([{transform:"translateY(0)"},{transform:"translateY("+(up?-100:100)+"%)"}],opt(850,350,E2)));
      a.push(o.querySelector(".hsc").animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY("+(up?-40:40)+"px)"}],opt(700,200,E3)));
      a.push(m.querySelector(".hsimg").animate([{transform:"translateY("+(up?100:-100)+"%)"},{transform:"translateY(0)"}],opt(850,350,E2)));
      a.push(m.querySelector(".fig").animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],opt(1600,350,E1)));
      [].forEach.call(m.querySelectorAll(".hsc>*"),function(el,k){a.push(el.animate([{opacity:0,transform:"translateY("+(up?40:-40)+"px)"},{opacity:1,transform:"translateY(0)"}],opt(1100,650+k*70,E3)))});
    }
    cur=nx;rollTo(cur);
    Promise.all(a.map(function(x){return x.finished})).then(function(){a.forEach(function(x){x.cancel()});o.classList.remove("out");stopClip(o.querySelector("video"));m.classList.remove("in");m.classList.add("cur");busy=false;sched(9000)});
  }
  var nb=document.getElementById("hnext"),pb=document.getElementById("hprev");
  if(nb)nb.addEventListener("click",function(){go("next")});if(pb)pb.addEventListener("click",function(){go("prev")});
  hv.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();go("next")}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();go("prev")}});
  hv.setAttribute("tabindex","0");
  var sy=null,sx=null;hv.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  hv.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=sy=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(dx<0?"next":"prev")});
  hv.addEventListener("mouseenter",function(){clearTimeout(T)});hv.addEventListener("mouseleave",function(){sched(5000)});
  sched(9000);
}
function clipsInit(){
  [].forEach.call(document.querySelectorAll(".fh video,.ncover video"),mountClip);
  var th=[].slice.call(document.querySelectorAll(".nth video"));
  th.forEach(function(v){var a=v.closest("a");if(FINE&&a){a.addEventListener("mouseenter",function(){mountClip(v)});a.addEventListener("mouseleave",function(){stopClip(v)})}});
  if(!FINE&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mountClip(e.target);else stopClip(e.target)})},{threshold:.7});th.forEach(function(v){io.observe(v)})}
}
function canEmbed(a){var top=true;try{top=window.self===window.top}catch(e){top=false}if(!top)return false;if(location.protocol==="file:")return !!a.getAttribute("data-vimeo");return /^https?:$/.test(location.protocol)}
function playerInit(){
  var P=document.getElementById("player"),F=document.getElementById("pframe"),C=document.getElementById("pclose"),LB=document.getElementById("lb");
  function close(){if(P&&!P.hidden){P.hidden=true;F.innerHTML="";document.body.classList.remove("lock")}if(LB&&!LB.hidden){LB.hidden=true;document.body.classList.remove("lock")}}
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[data-yt],a[data-vimeo]");
    if(a&&P&&canEmbed(a)){e.preventDefault();var y=a.getAttribute("data-yt"),v=a.getAttribute("data-vimeo");
      var src=v?"https://player.vimeo.com/video/"+v+"?autoplay=1&title=0&byline=0&portrait=0&dnt=1":"https://www.youtube-nocookie.com/embed/"+y+"?autoplay=1&rel=0&modestbranding=1";
      F.innerHTML='<iframe src="'+src+'" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Trailer"></iframe>';P.hidden=false;document.body.classList.add("lock");C.focus();return}
    var im=e.target.closest&&e.target.closest(".gallery img,.keyart img");
    if(im&&LB){LB.querySelector("img").src=im.src;LB.hidden=false;document.body.classList.add("lock");return}
    if(e.target===P||(C&&C.contains(e.target))||(LB&&LB.contains(e.target)))close();
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
}
function SEO(d){var m=document.querySelector('meta[name="description"]');if(m&&d)m.setAttribute("content",d)}
var TIMER=null;
function init(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  clearTimeout(TIMER);
  var host=document.getElementById("slides");
  if(host){var slides=[].slice.call(host.querySelectorAll(".slide")),cur=0,DUR=7000;
    var sched=function(ms){clearTimeout(TIMER);if(!reduce&&slides.length>1)TIMER=setTimeout(function(){go(cur+1)},ms)};
    var go=function(n){slides[cur].classList.remove("on");cur=(n+slides.length)%slides.length;slides[cur].classList.add("on");sched(DUR)};
    host.addEventListener("click",function(e){var b=e.target.closest("[data-i]");if(b)go(+b.getAttribute("data-i"))});
    host.addEventListener("mouseenter",function(){clearTimeout(TIMER)});
    host.addEventListener("mouseleave",function(){sched(4000)});
    sched(DUR);}
  var grid=document.getElementById("grid"),sN=document.getElementById("s-new"),sA=document.getElementById("s-az");
  if(grid&&sN&&sA){var cards=[].slice.call(grid.children);
    var sortBy=function(az){cards.slice().sort(function(a,b){if(az)return a.getAttribute("data-title").localeCompare(b.getAttribute("data-title"),"it");return(+b.getAttribute("data-year")||0)-(+a.getAttribute("data-year")||0)||(+a.getAttribute("data-i"))-(+b.getAttribute("data-i"))}).forEach(function(c){grid.appendChild(c)});sN.setAttribute("aria-pressed",String(!az));sA.setAttribute("aria-pressed",String(az))};
    sN.addEventListener("click",function(){sortBy(false)});sA.addEventListener("click",function(){sortBy(true)});}
  var copy=document.getElementById("copy"),mail=document.getElementById("mail");
  if(copy&&mail){copy.hidden=false;copy.addEventListener("click",function(){
    var sel=function(){var r=document.createRange();r.selectNodeContents(mail);var s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent=copy.getAttribute("data-sel")};
    try{navigator.clipboard.writeText(mail.textContent.trim()).then(function(){copy.textContent=copy.getAttribute("data-ok")},sel)}catch(e){sel()}});}
  if(!reduce)[].forEach.call(document.querySelectorAll("video[data-src]"),function(v){v.src=v.getAttribute("data-src");v.addEventListener("playing",function(){v.classList.add("on")},{once:true});v.addEventListener("error",function(){v.remove()},{once:true});var p=v.play();if(p&&p.catch)p.catch(function(){})});
  heroInit();clipsInit();playerInit();
  hdr();
}
function hdr(){var b=document.getElementById("topbar");if(b)b.classList.toggle("sc",scrollY>8)}
addEventListener("scroll",hdr,{passive:true});
addEventListener("DOMContentLoaded",init);
