/* CINEMATIC behaviour: scene injection, typography reveal,
   scroll reveal, pointer parallax (rAF, transform only). */
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ready(fn){if(document.readyState!=="loading")fn();else document.addEventListener("DOMContentLoaded",fn)}
ready(function(){
  var hero=document.querySelector("header.hero.p3d-hero");
  if(hero&&!hero.querySelector(".c-scene")){
    var sub=hero.querySelector("p");
    if(sub)sub.textContent="स्पर्धा परीक्षेच्या तयारीसाठी अभ्यास, सराव, नोट्स आणि मार्गदर्शनाचे एक संपूर्ण डिजिटल व्यासपीठ.";
    var h1=hero.querySelector("h1");
    if(h1&&!reduced)h1.classList.add("c-h1-reveal");
    var scene=document.createElement("div");scene.className="c-scene";scene.setAttribute("aria-hidden","true");
    scene.innerHTML='<div class="c-beam"></div><div class="c-sphere"><div class="core"></div><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div><span class="node n1"></span><span class="node n2"></span><span class="node n3"></span></div>'+
      '<div class="c-book b1"><div class="cover"></div><div class="pages"></div><div class="title"></div></div>'+
      '<div class="c-book b2"><div class="cover"></div><div class="pages"></div><div class="title"></div></div>'+
      '<div class="c-book b3"><div class="cover"></div><div class="pages"></div><div class="title"></div></div>';
    hero.insertBefore(scene,hero.firstChild);
    if("IntersectionObserver" in window)new IntersectionObserver(function(es){hero.classList.toggle("hero-off",!es[0].isIntersecting)},{threshold:.02}).observe(hero);
    if(!reduced&&window.matchMedia("(pointer:fine)").matches){
      var sphere=scene.querySelector(".c-sphere"),raf=0,tx=0,ty=0;
      hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*18;ty=((e.clientY-r.top)/r.height-.5)*-12;if(!raf)raf=requestAnimationFrame(function(){raf=0;sphere.style.translate=tx+"px "+ty+"px"})},{passive:true});
    }
  }
  if(!reduced&&"IntersectionObserver" in window){
    var els=document.querySelectorAll("section,.card,.note-card,.practice-card,.pg-subject,.u-card,.p3d-card,.chapter,.hp-quiz");
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("c-in");io.unobserve(en.target)}})},{threshold:.06,rootMargin:"0px 0px -4% 0px"});
    els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top>window.innerHeight*0.92){el.classList.add("c-reveal");io.observe(el)}});
  }
});
})();
