/* Luxury interactions: mouse lighting + magnetic CTA + card tilt.
   Pointer-fine only, rAF-throttled, reduced-motion respected. No data touched. */
(function(){'use strict';
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if(reduced||!fine)return;
var raf=0;
document.addEventListener('pointermove',function(e){
 if(raf)return;
 raf=requestAnimationFrame(function(){raf=0;
  document.documentElement.style.setProperty('--lux-mx',(e.clientX/innerWidth*100)+'%');
  document.documentElement.style.setProperty('--lux-my',(e.clientY/innerHeight*60)+'%');
 });
},{passive:true});
document.querySelectorAll('.p3d-cta a,.btn.primary,.u-btn').forEach(function(el){
 el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
  el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.14)+'px,'+((e.clientY-r.top-r.height/2)*.22-2)+'px)';});
 el.addEventListener('pointerleave',function(){el.style.transform='';});
});
document.querySelectorAll('.p3d-card,.u-card,.pg-subject').forEach(function(el){
 el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.transform='perspective(760px) translateY(-6px) rotateX('+(-y*8)+'deg) rotateY('+(x*10)+'deg)';});
 el.addEventListener('pointerleave',function(){el.style.transform='';});
});
})();
