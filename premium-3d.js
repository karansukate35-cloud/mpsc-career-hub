
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* counters */
function dev(n){return String(n).replace(/\d/g,function(c){return '०१२३४५६७८९'[c]})}
document.querySelectorAll('[data-count]').forEach(function(el){var end=+el.dataset.count,suf=el.dataset.suffix||'';if(reduced){el.textContent=dev(end.toLocaleString('en-IN'))+suf;return}var t0=null,last=-1;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-p,3),v=Math.round(end*e);if(v!==last){last=v;el.textContent=dev(v.toLocaleString('en-IN'))+suf}if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)});
/* reveal */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('.p3d-reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});
/* dashboard: real localStorage only */
function arr(k){try{var v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function doneCount(){var s=0;['bhugol','rajyaghatana','buddhimatta','itihas','arthashastra','vidnyan','marathi','english'].forEach(function(x){try{var o=JSON.parse(localStorage.getItem('mpsc-notes-done-'+x)||'{}');s+=Array.isArray(o)?o.length:Object.keys(o).filter(function(k){return o[k]}).length}catch(e){}});return s}
var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v};
set('p3d-done',dev(doneCount()));set('p3d-wrong',dev(arr('mpsc-wrong-v1').length));set('p3d-bm',dev(arr('mpsc-bookmarks-v1').length));
try{var c=JSON.parse(localStorage.getItem('mpsc-continue-v1')||'null');var ce=document.getElementById('p3d-continue');if(ce&&c&&(c.title||c.url)){ce.textContent='पुढे सुरू ठेवा: '+(c.title||'शेवटचे पान');if(c.url)ce.href=c.url;}}catch(e){}
/* particles + parallax, desktop/lightweight */
var cv=document.getElementById('p3d-particles'),hero=document.querySelector('.p3d-hero');
if(cv&&hero&&!reduced&&!document.getElementById('fs-galaxy')){var ctx=cv.getContext('2d'),pts=[],W=0,H=0,raf=0,vis=true,lastT=0;
function size(){W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight;var n=W<640?12:36;pts=Array.from({length:n},function(){return{x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.5+.5,s:Math.random()*14+4}})}
function draw(t){raf=0;if(!vis||document.hidden)return;var dt=Math.min(50,t-(lastT||t))/1000;lastT=t;
 ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(165,243,252,.8)';ctx.beginPath();
 for(var k=0;k<pts.length;k++){var p=pts[k];p.y-=p.s*dt;if(p.y<-2){p.y=H+2;p.x=Math.random()*W}ctx.moveTo(p.x+p.r,p.y);ctx.arc(p.x,p.y,p.r,0,6.283)}
 ctx.fill();raf=requestAnimationFrame(draw)}
function kick(){if(vis&&!document.hidden&&!raf){lastT=0;raf=requestAnimationFrame(draw)}}
size();kick();
var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){size();kick()},180)},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;kick()},{threshold:.02}).observe(hero);
document.addEventListener('visibilitychange',kick);}
})();

/* ===== Phase 2 interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(pointer: fine)').matches;
/* scroll progress */
var bar=document.createElement('div');bar.className='p3d-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
var maxS=1,pRaf=0;function measure(){var h=document.documentElement;maxS=Math.max(1,h.scrollHeight-h.clientHeight)}
function prog(){if(pRaf)return;pRaf=requestAnimationFrame(function(){pRaf=0;bar.style.transform='scaleX('+Math.min(1,document.documentElement.scrollTop/maxS)+')'})}
measure();addEventListener('scroll',prog,{passive:true});addEventListener('resize',function(){measure();prog()},{passive:true});prog();
/* exam explorer tabs */
var tabs=document.querySelectorAll('.p3d-tab'),panels=document.querySelectorAll('.p3d-panel');
tabs.forEach(function(t){t.addEventListener('click',function(){
  tabs.forEach(function(x){x.classList.toggle('is-on',x===t);x.setAttribute('aria-selected',x===t?'true':'false')});
  panels.forEach(function(p){p.hidden=p.dataset.panel!==t.dataset.exam});
})});
/* notification search filter */
var inp=document.getElementById('p3d-notif-search'),none=document.getElementById('p3d-notif-none');
if(inp){inp.addEventListener('input',function(){var q=inp.value.trim().toLowerCase(),shown=0;
  document.querySelectorAll('.p3d-notif').forEach(function(c){var hit=!q||(c.dataset.search+' '+c.textContent).toLowerCase().indexOf(q)>-1;c.style.display=hit?'':'none';if(hit)shown++});
  if(none)none.hidden=shown>0;});}
/* ripple */
if(!reduced){document.querySelectorAll('.p3d-card,.p3d-cta a,.p3d-notif').forEach(function(el){
  el.addEventListener('pointerdown',function(e){var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height);
    var s=document.createElement('span');s.className='p3d-ripple';
    s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
    el.appendChild(s);setTimeout(function(){s.remove()},600);});});}
/* 3D tilt + magnetic, desktop pointer only */
if(fine&&!reduced){
  document.querySelectorAll('.p3d-card,.p3d-notif').forEach(function(el){var r=null,raf=0,lx=0,ly=0;
    el.addEventListener('pointerenter',function(){r=el.getBoundingClientRect()});
    el.addEventListener('pointermove',function(e){lx=e.clientX;ly=e.clientY;if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!r)r=el.getBoundingClientRect();
      var x=(lx-r.left)/r.width-.5,y=(ly-r.top)/r.height-.5;
      el.style.transform='perspective(700px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateY(-4px)';});},{passive:true});
    el.addEventListener('pointerleave',function(){r=null;el.style.transform=''});});
  document.querySelectorAll('.p3d-cta a').forEach(function(el){var r=null,raf=0,lx=0,ly=0;
    el.addEventListener('pointerenter',function(){r=el.getBoundingClientRect()});
    el.addEventListener('pointermove',function(e){lx=e.clientX;ly=e.clientY;if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!r)r=el.getBoundingClientRect();
      el.style.transform='translate3d('+((lx-r.left-r.width/2)*.14)+'px,'+((ly-r.top-r.height/2)*.22)+'px,0)';});},{passive:true});
    el.addEventListener('pointerleave',function(){r=null;el.style.transform=''});});
}
})();

/* ===== Demo V3: sitewide micro-interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(pointer: fine)').matches;
/* auto scroll-reveal for sections/cards (never quiz options/buttons) */
if(!reduced&&'IntersectionObserver' in window){
  var els=document.querySelectorAll('main section,section,.card,.chapter,.note-card,.pg-subject,.biglink');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
  var below=[];els.forEach(function(el){if(below.length>=80)return;if(el.getBoundingClientRect().top>innerHeight*0.92)below.push(el)});
  below.forEach(function(el){el.classList.add('p3d-auto');io.observe(el)});
  /* safety: never leave content hidden */
  setTimeout(function(){document.querySelectorAll('.p3d-auto:not(.in)').forEach(function(el){el.classList.add('in')})},3500);
}
/* ripple on premium buttons */
if(!reduced){document.querySelectorAll('.btn,button.primary,.btn-gold').forEach(function(el){
  el.addEventListener('pointerdown',function(e){var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height);
    var s=document.createElement('span');s.className='p3d-ripple';
    s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
    el.appendChild(s);setTimeout(function(){s.remove()},600);});});}
/* gentle tilt on subject/big cards, desktop only */
if(fine&&!reduced){document.querySelectorAll('.biglink,.note-card').forEach(function(el){var r=null,raf=0,lx=0,ly=0;
  el.addEventListener('pointerenter',function(){r=el.getBoundingClientRect()});
  el.addEventListener('pointermove',function(e){lx=e.clientX;ly=e.clientY;if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!r)r=el.getBoundingClientRect();
    var x=(lx-r.left)/r.width-.5,y=(ly-r.top)/r.height-.5;
    el.style.transform='perspective(760px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg) translateY(-3px)';});},{passive:true});
  el.addEventListener('pointerleave',function(){r=null;el.style.transform=''});});}
})();

/* ===== Demo V4: visible 3D animation interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero=document.querySelector('.p3d-hero');
if(hero&&!reduced){
  var wrap=hero.querySelector('.p3d-cube-wrap');
  var floats=hero.querySelectorAll('.p3d-float'),hr=null,hRaf=0,hx=0,hy=0;
  hero.addEventListener('pointerenter',function(){hr=hero.getBoundingClientRect()});
  hero.addEventListener('pointermove',function(e){hx=e.clientX;hy=e.clientY;if(hRaf)return;
    hRaf=requestAnimationFrame(function(){hRaf=0;if(!hr)hr=hero.getBoundingClientRect();
    var x=(hx-hr.left)/hr.width-.5,y=(hy-hr.top)/hr.height-.5;
    if(wrap)wrap.style.transform='scale(.54) rotateY('+(x*22)+'deg) rotateX('+(-y*14)+'deg) translate3d('+(x*12)+'px,'+(y*8)+'px,0)';
    floats.forEach(function(o,i){o.style.translate=(x*(8+i*5))+'px '+(y*(6+i*4))+'px';});});},{passive:true});
  hero.addEventListener('pointerleave',function(){hr=null;
    if(wrap)wrap.style.transform='';
    floats.forEach(function(o){o.style.translate=''});});
  /* battery: pause cube/orbits/floats when hero off-screen or tab hidden */
  function pause(){hero.classList.toggle('p3d-paused',document.hidden||!hero.__vis)}
  hero.__vis=true;
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){hero.__vis=es[0].isIntersecting;pause()},{threshold:.02}).observe(hero);}
  document.addEventListener('visibilitychange',pause);
}
/* card tilt incl. touch (desktop already handled above; this adds touch + notif/dash) */
if(!reduced){
  document.querySelectorAll('.p3d-card,.p3d-notif,.p3d-dash>div').forEach(function(el){
    var tr=null,tRaf=0,tx=0,ty=0;
    el.addEventListener('pointermove',function(e){
      if(e.pointerType==='mouse'&&matchMedia('(pointer: fine)').matches)return;
      tx=e.clientX;ty=e.clientY;if(tRaf)return;
      tRaf=requestAnimationFrame(function(){tRaf=0;if(!tr)tr=el.getBoundingClientRect();
      var x=(tx-tr.left)/tr.width-.5,y=(ty-tr.top)/tr.height-.5;
      el.style.transform='perspective(700px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)';});
    },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(t){
      el.addEventListener(t,function(){tr=null;el.style.transform=''});});
  });
}
})();

/* Complete V3: library search + daily plan from real data */
(function(){var i=document.getElementById('p3d-lib-search');if(i){i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),n=0;document.querySelectorAll('.p3d-lib').forEach(function(c){var ok=!q||(c.dataset.search+' '+c.textContent).toLowerCase().includes(q);c.style.display=ok?'':'none';if(ok)n++});var e=document.getElementById('p3d-lib-none');if(e)e.hidden=n>0;});}try{var w=JSON.parse(localStorage.getItem('mpsc-wrong-v1')||'[]');var pl=document.getElementById('p3d-plan');if(pl&&w.length)pl.textContent='आजचा अभ्यास: चुकलेले '+w.length+' प्रश्न आधी उजळणी करा, मग १ नवीन प्रकरण वाचा.';}catch(e){}})();

/* ===== Solar System hero animation: transform/opacity only ===== */
(function(){'use strict';
var stage=document.querySelector('.p3d-stage.solar');if(!stage)return;
var planets=[].slice.call(stage.querySelectorAll('.solar-planet')).map(function(el){
 return{el:el,r:+el.dataset.r,period:+el.dataset.period,phase:+el.dataset.phase};});
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('u-reduced');
var W=0,vis=true,raf=0,last=0,elapsed=0;
function size(){W=stage.clientWidth}
function place(t){
 for(var i=0;i<planets.length;i++){var p=planets[i];
  var a=p.phase+t*(6.283185307/p.period);
  var rx=W/2*p.r,ry=rx*0.4,sin=Math.sin(a),depth=(sin+1)/2;
  var x=Math.cos(a)*rx,y=sin*ry,sc=0.74+depth*0.42;
  p.el.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+sc.toFixed(3)+')';
  p.el.style.opacity=(0.52+depth*0.48).toFixed(3);
  var z=sin>0.25?6:(sin<-0.25?2:5);if(p.z!==z){p.z=z;p.el.style.zIndex=z}
 }}
function loop(now){raf=0;if(!vis||document.hidden)return;
 if(last)elapsed+=Math.min(50,now-last)/1000;last=now;place(elapsed);
 raf=requestAnimationFrame(loop)}
function kick(){if(!reduced&&vis&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(loop)}}
size();place(0);kick();
var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){size();place(elapsed)},150)},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;kick()},{threshold:.02}).observe(stage);
document.addEventListener('visibilitychange',kick);
})();
