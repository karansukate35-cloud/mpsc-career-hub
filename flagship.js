(function(){'use strict';var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('u-reduced');

const stage=document.getElementById('fs-stage');
[['🌍 भूगोल',-132,-196],['🏛️ राज्यघटना',126,-214],['📜 इतिहास',-128,-118],['🔬 विज्ञान',124,-132],['💰 अर्थशास्त्र',-104,-258],['🧮 गणित',104,-268],['📖 मराठी',0,-292],['🔤 English',-136,-240]]
.forEach(([t,dx,dy],i)=>{const c=document.createElement('div');c.className='fs-chip';c.textContent=t;
 c.style.setProperty('--dx',dx+'px');c.style.setProperty('--dy',dy+'px');c.style.animationDelay=(i*.55)+'s';stage.appendChild(c)});
// Galaxy light trails: canvas, transform-only particles with fading trails, pause off-screen
const cv=document.getElementById('fs-galaxy'),ctx=cv.getContext('2d');let W,H,run=true;
function size(){var d=Math.min(1.25,window.devicePixelRatio||1);W=cv.width=stage.clientWidth*d;H=cv.height=stage.clientHeight*d;cv.dataset.d=d}size();addEventListener('resize',size);
const P=Array.from({length:innerWidth<640?20:34},(_,i)=>({a:Math.random()*6.28,r:60+Math.random()*150,s:.004+Math.random()*.008,
 c:['#00D9FF','#815BFF','#F5F7FF'][i%3],w:1+Math.random()*1.8}));
new IntersectionObserver(e=>run=e[0].isIntersecting).observe(stage);
(function loop(){if(!reduced)requestAnimationFrame(loop);if(!run||document.hidden)return;
 ctx.clearRect(0,0,W,H);const cx=W/2,cy=H*.47;
 for(const p of P){p.a+=p.s;const dd=+cv.dataset.d||1;const x=cx+Math.cos(p.a)*p.r*dd,y=cy+Math.sin(p.a)*p.r*.72*dd/1.4;
  const x2=cx+Math.cos(p.a-.16)*p.r*dd,y2=cy+Math.sin(p.a-.16)*p.r*.72*dd/1.4;
  ctx.strokeStyle=p.c;ctx.globalAlpha=.75;ctx.lineWidth=p.w;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x,y);ctx.stroke();
  ctx.globalAlpha=1;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(x,y,p.w*1.4,0,6.28);ctx.fill()}
 ctx.globalAlpha=1})();

})();
