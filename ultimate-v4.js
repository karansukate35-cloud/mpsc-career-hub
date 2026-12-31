(function(){'use strict';
var dev=function(n){return String(n).replace(/\d/g,function(c){return '०१२३४५६७८९'[c]})};
function arr(k){try{var v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function doneCount(){var s=0;['bhugol','rajyaghatana','buddhimatta','itihas','arthashastra','vidnyan','marathi','english'].forEach(function(x){try{var o=JSON.parse(localStorage.getItem('mpsc-notes-done-'+x)||'{}');s+=Array.isArray(o)?o.length:Object.keys(o).filter(function(k){return o[k]}).length}catch(e){}});return s}
/* skip link + active nav */
var skip=document.createElement('a');skip.className='u-skip';skip.href='#main';skip.textContent='मुख्य मजकुराकडे जा';document.body.prepend(skip);
var main=document.querySelector('main');if(main&&!main.id)main.id='main';
function normPath(p){try{p=decodeURIComponent(p)}catch(e){}return p.replace(/index\.html$/,'').replace(/\/+$/,'/')||'/'}
var here=normPath(location.pathname);
document.querySelectorAll('nav a,.bottom-nav a,.bottomnav a,.hubnav a').forEach(function(a){
 var raw=a.getAttribute('href')||'';if(!raw||raw.charAt(0)==='#')return;
 var target;try{target=normPath(new URL(raw,location.href).pathname)}catch(e){return}
 if(target===here){a.classList.add('u-active');a.setAttribute('aria-current','page')}
 else{a.classList.remove('u-active');if(a.getAttribute('aria-current')==='page')a.removeAttribute('aria-current')}});
/* preferences (real, persisted) */
try{if(localStorage.getItem('u-reduced')==='1')document.documentElement.classList.add('u-reduced');
if(localStorage.getItem('u-large')==='1')document.documentElement.classList.add('u-large');}catch(e){}
/* dashboard viz from real localStorage */
var done=doneCount(),wrong=arr('mpsc-wrong-v1').length,bm=arr('mpsc-bookmarks-v1').length;
var pct=done?Math.min(100,Math.round(done/255*100)):0;
var ring=document.getElementById('u-ring');if(ring){ring.style.setProperty('--p',pct);ring.textContent=dev(pct)+'%';}
[['u-bar-done',done,255],['u-bar-wrong',wrong,Math.max(20,wrong)],['u-bar-bm',bm,Math.max(20,bm)]].forEach(function(t){var e=document.getElementById(t[0]);if(e)setTimeout(function(){e.style.transform='scaleX('+Math.min(1,t[1]/t[2])+')'},150);var n=document.getElementById(t[0]+'-n');if(n)n.textContent=dev(t[1]);});
/* study planner: today's checklist, real localStorage by date */
var today=new Date().toISOString().slice(0,10),key='u-plan-'+today,saved={};
try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
document.querySelectorAll('[data-plan]').forEach(function(cb){cb.checked=!!saved[cb.dataset.plan];
cb.addEventListener('change',function(){saved[cb.dataset.plan]=cb.checked;try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}planPct();});});
function planPct(){var all=document.querySelectorAll('[data-plan]'),on=0;all.forEach(function(c){if(c.checked)on++});
var e=document.getElementById('u-plan-pct');if(e&&all.length)e.textContent=dev(Math.round(on/all.length*100))+'% पूर्ण';}
planPct();
/* settings buttons */
function bind(id,fn){var e=document.getElementById(id);if(e)e.addEventListener('click',fn)}
bind('u-theme',function(){var cur=document.documentElement.dataset.theme==='dark'?'light':'dark';
document.documentElement.dataset.theme=cur;try{localStorage.setItem('mpsc-theme',cur)}catch(e){}});
bind('u-vibrate',function(){var cur=localStorage.getItem('mpsc-vibrate')==='off'?'on':'off';
try{localStorage.setItem('mpsc-vibrate',cur)}catch(e){}this.textContent=cur==='off'?'Vibration: बंद':'Vibration: चालू';if(cur==='on'&&navigator.vibrate)navigator.vibrate(90);});
bind('u-motion',function(){var on=document.documentElement.classList.toggle('u-reduced');
try{localStorage.setItem('u-reduced',on?'1':'0')}catch(e){}});
bind('u-font',function(){var on=document.documentElement.classList.toggle('u-large');
try{localStorage.setItem('u-large',on?'1':'0')}catch(e){}});
var vb=document.getElementById('u-vibrate');if(vb&&localStorage.getItem('mpsc-vibrate')==='off')vb.textContent='Vibration: बंद';
/* AI indicator */
if(/ai-assistant/.test(location.pathname)){var h=document.querySelector('h1,h2');if(h&&!h.querySelector('.u-ai-dot')){var d=document.createElement('span');d.className='u-ai-dot';d.setAttribute('aria-label','AI तयार आहे');h.prepend(d);h.insertAdjacentText('afterbegin',' ');}}
})();
