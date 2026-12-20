/* MPSC Career Hub — site search + progress save (localStorage) */
(function(){
  var BASE = location.pathname.indexOf('/notes/') > -1 ? '../' : '';
  var INDEX = [{"t": "मुख्य पेज — MPSC तयारी, मोफत, मराठीत", "u": "", "k": "पेज"}, {"t": "अभ्यासक्रम — राज्यसेवा, गट-ब, गट-क", "u": "abhyaskram.html", "k": "पेज"}, {"t": "प्रश्नसराव क्विझ — टप्पा व विषयानुसार", "u": "quiz.html", "k": "पेज"}, {"t": "नोट्स विभाग", "u": "notes/", "k": "पेज"}, {"t": "आमच्याबद्दल · संपर्क", "u": "about.html", "k": "पेज"}, {"t": "भूगोल: महाराष्ट्र : स्थान, विस्तार व सीमा", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: प्राकृतिक विभाग", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्वतरांगा, शिखरे व घाट", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: नद्या व नदीखोरी — गोदावरी प्रणाली", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: कृष्णा-भीमा, तापी-नर्मदा व कोकण नद्या", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: धरणे, जलाशय व सिंचन", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: हवामान व पर्जन्य", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: मृदा (जमिनीचे प्रकार)", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: शेती व प्रमुख पिके", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: खनिजे व ऊर्जा संसाधने", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: उद्योग व प्रमुख शहरे", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: लोकसंख्या — जनगणना २०११", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: प्रशासकीय विभाग व जिल्हे", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: वने, राष्ट्रीय उद्याने व जैवविविधता", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: वाहतूक, बंदरे व पर्यटन", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पृथ्वी व भारत भूगोल — मूलभूत संकल्पना", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: नकाशा-आधारित प्रश्न — नदी, धरण, शिखर ओळखा", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: चालू घडामोडींशी जोडलेले प्रश्न", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: जिल्हानिहाय तपशील — ३६ जिल्हे", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: मागील वर्षांचे प्रश्न (PYQ) — स्वतंत्र संच", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्यावरण व हवामान बदल — महाराष्ट्र", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पृथ्वी व सूर्यमाला — सखोल", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: जगाचा भूगोल — खंड, देश व भूरूपे", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: भारताचा भूगोल — सखोल", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: आपत्ती व्यवस्थापन व हवामान धोके", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: पर्यावरण करार व संवर्धन — सखोल", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: महाराष्ट्र किनारा, भूगर्भ व बेटे", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: काय कमी आहे — प्रामाणिक मर्यादा व तपासणी अहवाल", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "भूगोल: अभ्यासक्रम तपासणी यादी — १००% व्याप्ती", "u": "notes/bhugol.html", "k": "भूगोल प्रकरण"}, {"t": "राज्यघटना: घटना निर्मिती, सरनामा व वैशिष्ट्ये", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: संघराज्य, नागरिकत्व, भाग व अनुसूची", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: मूलभूत हक्क", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: मार्गदर्शक तत्त्वे व मूलभूत कर्तव्ये", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: राष्ट्रपती, उपराष्ट्रपती व केंद्रीय मंत्रिमंडळ", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: संसद", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: न्यायव्यवस्था", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: राज्य शासन व महाराष्ट्र विधिमंडळ", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: केंद्र–राज्य संबंध, आणीबाणी व घटनादुरुस्ती", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: पंचायत राज", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: नगरपालिका व शहरी स्थानिक स्वराज्य", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: घटनात्मक व इतर संस्था", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: निवडणूक प्रक्रिया व राजकीय पक्ष", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: आरक्षण व विशेष तरतुदी", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महत्त्वाच्या घटनादुरुस्त्या व खटले", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: महाराष्ट्र शासन व जिल्हा प्रशासन", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: केंद्रशासित प्रदेश, भाषा व नागरी सेवा", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यघटना: लोकपाल, इतर आयोग व राष्ट्रीय प्रतीके", "u": "notes/rajyaghatana.html", "k": "राज्यघटना प्रकरण"}, {"t": "राज्यसेवा क्विझ — इतिहास", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — भूगोल", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — राज्यशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — अर्थशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — विज्ञान", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — चालू घडामोडी", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html", "k": "क्विझ"}, {"t": "राज्यसेवा क्विझ — पर्यावरण", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — इतिहास", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — भूगोल", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — राज्यशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — अर्थशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — विज्ञान", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — चालू घडामोडी", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-ब क्विझ — पर्यावरण", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — इतिहास", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — भूगोल", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — राज्यशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — अर्थशास्त्र", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — विज्ञान", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — चालू घडामोडी", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — अंकगणित व बुद्धिमत्ता", "u": "quiz.html", "k": "क्विझ"}, {"t": "गट-क क्विझ — पर्यावरण", "u": "quiz.html", "k": "क्विझ"}];
  function lsGet(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

  /* ---- Site search ---- */
  var style=document.createElement('style');
  style.textContent='.mpsc-search-btn{position:fixed;right:14px;bottom:84px;z-index:999;width:52px;height:52px;border-radius:50%;border:0;background:#0b2c4a;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}'
   +'.mpsc-search-overlay{position:fixed;inset:0;z-index:1000;background:rgba(5,20,38,.72);display:none;padding:18px 14px}'
   +'.mpsc-search-overlay.open{display:block}'
   +'.mpsc-search-box{max-width:560px;margin:6vh auto;background:#fff;color:#14202e;border-radius:16px;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.35)}'
   +'.mpsc-search-box input{width:100%;box-sizing:border-box;font-size:18px;padding:12px 14px;border:2px solid #0b2c4a;border-radius:10px}'
   +'.mpsc-search-results{max-height:52vh;overflow:auto;margin-top:10px}'
   +'.mpsc-search-results a{display:block;padding:10px 12px;border-radius:10px;color:#14202e;text-decoration:none;font-weight:600}'
   +'.mpsc-search-results a:hover,.mpsc-search-results a:focus{background:#eef4fb}'
   +'.mpsc-search-results small{display:block;color:#5a6b7a;font-weight:400}'
   +'.mpsc-done-badge{display:inline-block;margin-left:8px;background:#177245;color:#fff;border-radius:999px;padding:1px 9px;font-size:12px;font-weight:700;cursor:pointer}'
   +'.mpsc-check{margin-right:8px;width:18px;height:18px;vertical-align:-3px;accent-color:#177245}';
  document.head.appendChild(style);
  var btn=document.createElement('button');
  btn.type='button'; btn.className='mpsc-search-btn'; btn.textContent='🔍';
  btn.setAttribute('aria-label','साइटवर शोधा'); btn.title='साइटवर शोधा';
  var overlay=document.createElement('div');
  overlay.className='mpsc-search-overlay'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-label','साइट शोध');
  overlay.innerHTML='<div class="mpsc-search-box"><label style="font-weight:800;display:block;margin-bottom:8px">साइटवर शोधा</label>'
    +'<input type="search" placeholder="उदा. नद्या, कलम ३२, राज्यसेवा क्विझ…" aria-label="शोध शब्द">'
    +'<div class="mpsc-search-results"></div></div>';
  document.body.appendChild(btn); document.body.appendChild(overlay);
  var input=overlay.querySelector('input'), results=overlay.querySelector('.mpsc-search-results');
  function render(q){
    q=(q||'').trim().toLowerCase();
    var hits=INDEX.filter(function(x){ return !q || x.t.toLowerCase().indexOf(q)>-1 || x.k.indexOf(q)>-1; }).slice(0,30);
    results.innerHTML=hits.length?hits.map(function(x){
      return '<a href="'+BASE+x.u+'">'+x.t+'<small>'+x.k+'</small></a>';}).join('')
      :'<p style="padding:10px">काही सापडले नाही. दुसरा शब्द वापरून पहा.</p>';
  }
  btn.addEventListener('click',function(){ overlay.classList.add('open'); render(''); input.focus(); });
  overlay.addEventListener('click',function(e){ if(e.target===overlay) overlay.classList.remove('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') overlay.classList.remove('open'); });
  input.addEventListener('input',function(){ render(input.value); });
  var qp=new URLSearchParams(location.search).get('q');
  if(qp){ overlay.classList.add('open'); input.value=qp; render(qp); }

  /* ---- Syllabus checklist (abhyaskram) ---- */
  if(/abhyaskram\.html$/.test(location.pathname)){
    var done=lsGet('mpsc-syllabus-done',{});
    document.querySelectorAll('main li, .card li, section li').forEach(function(li,i){
      if(li.querySelector('input.mpsc-check')) return;
      var key='li-'+i+'-'+li.textContent.trim().slice(0,40);
      var cb=document.createElement('input');
      cb.type='checkbox'; cb.className='mpsc-check'; cb.checked=!!done[key];
      cb.setAttribute('aria-label','हा मुद्दा पूर्ण झाला');
      cb.addEventListener('change',function(){ done[key]=cb.checked; lsSet('mpsc-syllabus-done',done); });
      li.insertBefore(cb,li.firstChild);
    });
  }

  /* ---- Notes chapter completion ---- */
  if(/notes\/(bhugol|rajyaghatana)\.html$/.test(location.pathname)){
    var page=location.pathname.indexOf('bhugol')>-1?'bhugol':'rajyaghatana';
    var doneCh=lsGet('mpsc-notes-done-'+page,{});
    function paint(){
      document.querySelectorAll('[data-ch]').forEach(function(el){
        var id=el.getAttribute('data-ch');
        var badge=el.querySelector('.mpsc-done-badge');
        if(doneCh[id] && !badge){
          badge=document.createElement('span'); badge.className='mpsc-done-badge';
          badge.textContent='✓ पूर्ण'; badge.title='पूर्ण म्हणून खूण काढण्यासाठी दाबा';
          badge.addEventListener('click',function(e){ e.stopPropagation(); delete doneCh[id]; lsSet('mpsc-notes-done-'+page,doneCh); paint(); });
          el.appendChild(badge);
        } else if(!doneCh[id] && badge){ badge.remove(); }
      });
    }
    document.addEventListener('click',function(e){
      var el=e.target.closest('[data-ch]');
      if(el && !e.target.closest('.mpsc-done-badge')){
        var id=el.getAttribute('data-ch');
        setTimeout(function(){
          if(!document.querySelector('.mpsc-mark-done')){
            var bar=document.createElement('button');
            bar.type='button'; bar.className='mpsc-mark-done';
            bar.style.cssText='display:block;margin:14px auto;padding:12px 22px;border:0;border-radius:999px;background:#177245;color:#fff;font-size:16px;font-weight:800;cursor:pointer';
            bar.textContent=doneCh[id]?'✓ हे प्रकरण पूर्ण झाले आहे':'हे प्रकरण पूर्ण झाले — खूण करा ✓';
            bar.addEventListener('click',function(){
              if(doneCh[id]) delete doneCh[id]; else doneCh[id]=1;
              lsSet('mpsc-notes-done-'+page,doneCh); paint();
              bar.textContent=doneCh[id]?'✓ हे प्रकरण पूर्ण झाले आहे':'हे प्रकरण पूर्ण झाले — खूण करा ✓';
            });
            var main=document.querySelector('main')||document.body;
            main.appendChild(bar);
          }
        },350);
      }
    });
    new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});
    paint();
  }
})();
