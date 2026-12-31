
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* counters */
function dev(n){return String(n).replace(/\d/g,function(c){return '०१२३४५६७८९'[c]})}
document.querySelectorAll('[data-count]').forEach(function(el){var end=+el.dataset.count,suf=el.dataset.suffix||'';if(reduced){el.textContent=dev(end.toLocaleString('en-IN'))+suf;return}var t0=null;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1200);el.textContent=dev(Math.round(end*p).toLocaleString('en-IN'))+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)});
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
if(cv&&hero&&!reduced){var ctx=cv.getContext('2d'),pts=[],W,H;function size(){W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight;pts=Array.from({length:Math.min(55,W/14)},function(){return{x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,s:Math.random()*.35+.08}})}size();addEventListener('resize',size);
(function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(165,243,252,.85)';pts.forEach(function(p){ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();p.y-=p.s;if(p.y<0){p.y=H;p.x=Math.random()*W}});requestAnimationFrame(draw)})();
hero.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hero.querySelectorAll('.p3d-orb').forEach(function(o,i){o.style.translate=(x*(10+i*6))+'px '+(y*(8+i*5))+'px'})});}
})();

/* ===== Phase 2 interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(pointer: fine)').matches;
/* scroll progress */
var bar=document.createElement('div');bar.className='p3d-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
function prog(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%'}
addEventListener('scroll',prog,{passive:true});prog();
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
  document.querySelectorAll('.p3d-card,.p3d-notif').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(700px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)';});
    el.addEventListener('pointerleave',function(){el.style.transform=''});});
  document.querySelectorAll('.p3d-cta a').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
      el.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.28)+'px';});
    el.addEventListener('pointerleave',function(){el.style.translate=''});});
}
})();

/* ===== Demo V3: sitewide micro-interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(pointer: fine)').matches;
/* auto scroll-reveal for sections/cards (never quiz options/buttons) */
if(!reduced&&'IntersectionObserver' in window){
  var els=document.querySelectorAll('main section,section,.card,.chapter,.note-card,.pg-subject,.biglink');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
  var n=0;els.forEach(function(el){if(n++>140)return;var r=el.getBoundingClientRect();
    if(r.top>innerHeight*0.92){el.classList.add('p3d-auto');io.observe(el);}});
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
if(fine&&!reduced){document.querySelectorAll('.pg-subject,.biglink,.note-card').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='perspective(760px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)';});
  el.addEventListener('pointerleave',function(){el.style.transform=''});});}
})();

/* ===== Demo V4: visible 3D animation interactions ===== */
(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero=document.querySelector('.p3d-hero');
if(hero&&!reduced){
  var wrap=hero.querySelector('.p3d-cube-wrap'),stage=hero.querySelector('.p3d-stage');
  /* parallax tilt: mouse AND touch (passive, never blocks scroll/taps) */
  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    if(wrap)wrap.style.transform='rotateY('+(x*26)+'deg) rotateX('+(-y*16)+'deg) translate3d('+(x*14)+'px,'+(y*10)+'px,0)';
    if(stage)stage.style.setProperty('--px',x.toFixed(3));
    hero.querySelectorAll('.p3d-float').forEach(function(o,i){
      o.style.translate=(x*(8+i*5))+'px '+(y*(6+i*4))+'px';});
  },{passive:true});
  hero.addEventListener('pointerleave',function(){
    if(wrap)wrap.style.transform='';
    hero.querySelectorAll('.p3d-float').forEach(function(o){o.style.translate=''});});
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
    el.addEventListener('pointermove',function(e){
      if(e.pointerType==='mouse'&&matchMedia('(pointer: fine)').matches)return; /* existing handler */
      var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(700px) rotateY('+(x*9)+'deg) rotateX('+(-y*9)+'deg) translateY(-3px)';
    },{passive:true});
    ['pointerup','pointercancel','pointerleave'].forEach(function(t){
      el.addEventListener(t,function(){el.style.transform=''});});
  });
}
})();

/* Complete V3: library search + daily plan from real data */
(function(){var i=document.getElementById('p3d-lib-search');if(i){i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),n=0;document.querySelectorAll('.p3d-lib').forEach(function(c){var ok=!q||(c.dataset.search+' '+c.textContent).toLowerCase().includes(q);c.style.display=ok?'':'none';if(ok)n++});var e=document.getElementById('p3d-lib-none');if(e)e.hidden=n>0;});}try{var w=JSON.parse(localStorage.getItem('mpsc-wrong-v1')||'[]');var pl=document.getElementById('p3d-plan');if(pl&&w.length)pl.textContent='आजचा अभ्यास: चुकलेले '+w.length+' प्रश्न आधी उजळणी करा, मग १ नवीन प्रकरण वाचा.';}catch(e){}})();
