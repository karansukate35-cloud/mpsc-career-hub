/* Luxury interactions — super-smooth: rAF-throttled, cached rects,
   transform-only. No root CSS-var lighting (that repainted the whole
   page background on every pointermove). Pointer-fine only. */
(function(){'use strict';
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if(reduced||!fine)return;
function track(el,fn){var r=null,raf=0,lx=0,ly=0;
 el.addEventListener('pointerenter',function(){r=el.getBoundingClientRect()});
 el.addEventListener('pointermove',function(e){lx=e.clientX;ly=e.clientY;if(raf)return;
  raf=requestAnimationFrame(function(){raf=0;if(!r)r=el.getBoundingClientRect();fn(r,lx,ly)});},{passive:true});
 el.addEventListener('pointerleave',function(){r=null;el.style.transform=''});}
document.querySelectorAll('.p3d-cta a,.btn.primary,.u-btn').forEach(function(el){
 track(el,function(r,x,y){el.style.transform='translate3d('+((x-r.left-r.width/2)*.12)+'px,'+((y-r.top-r.height/2)*.2-2)+'px,0)'});});
document.querySelectorAll('.u-card,.pg-subject').forEach(function(el){
 track(el,function(r,x,y){var px=(x-r.left)/r.width-.5,py=(y-r.top)/r.height-.5;
  el.style.transform='perspective(760px) translateY(-5px) rotateX('+(-py*6)+'deg) rotateY('+(px*8)+'deg)'});});
})();
