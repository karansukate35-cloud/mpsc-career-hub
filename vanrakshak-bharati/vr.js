/* वनरक्षक भरती — इंटरअॅक्टिव्ह क्विझ + Mock परीक्षा इंजिन
   मूळ प्रश्न/पर्याय/उत्तरे/स्पष्टीकरणे तशीच वापरली जातात; फक्त क्रम random होतो.
   नियम: उत्तर निवडल्यावर lock, बरोबर हिरवे / चूक लाल + बरोबर उत्तर,
   🎉✅ / 😞❌ shake, streak कौतुक, मागील/पुढील बटणे स्पष्टीकरणाखाली. */
(function () {
  'use strict';
  var LETTERS = ['अ', 'ब', 'क', 'ड'];
  var DEV = '०१२३४५६७८९';
  function mr(n) { return String(n).replace(/\d/g, function (d) { return DEV[+d]; }); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function textOf(html) {
    var d = document.createElement('div'); d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  /* ---------- थीम + मेनू ---------- */
  function initChrome() {
    var btn = document.querySelector('.vr-theme-btn');
    function paint() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (btn) btn.textContent = dark ? '☀️' : '🌙';
    }
    if (btn) btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('mpsc-theme', next); } catch (e) {}
      paint();
    });
    paint();
    var menuBtn = document.querySelector('.vr-menu-btn');
    var panel = document.querySelector('.vr-menu-panel');
    if (menuBtn && panel) {
      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = panel.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (!panel.contains(e.target)) {
          panel.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ---------- प्रश्न वाचणे (मूळ markup मधून) ---------- */
  function answerKeyMap() {
    var map = {};
    document.querySelectorAll('.key li').forEach(function (li) {
      var m = (li.textContent || '').trim().match(/^प्र\.?\s*([०-९0-9]+)[.।]?\s*([अबकड])[.।)]/);
      if (m) map[m[1]] = { idx: LETTERS.indexOf(m[2]), html: li.innerHTML };
    });
    return map;
  }
  function parseAnswer(el, keyMap, fallbackNo) {
    var da = el.getAttribute && el.getAttribute('data-answer');
    if (da && 'ABCD'.indexOf(da) >= 0) return 'ABCD'.indexOf(da);
    var det = el.querySelector('details');
    if (det) {
      var txt = det.textContent || '';
      var m = txt.match(/बरोबर उत्तर:\s*([१२३४A-D])\s*[).]/) ||
              txt.match(/Answer:\s*([A-D])/) ||
              txt.match(/उत्तर:\s*\(([A-D])\)/) ||
              txt.match(/उत्तर:\s*([अबकड])\s*[.।)]/);
      if (m) {
        var c = m[1];
        if ('१२३४'.indexOf(c) >= 0) return '१२३४'.indexOf(c);
        if ('ABCD'.indexOf(c) >= 0) return 'ABCD'.indexOf(c);
        return LETTERS.indexOf(c);
      }
    }
    var stemTxt = el.textContent || '';
    var qm = stemTxt.match(/प्र\.?\s*([०-९0-9]+)/);
    var no = qm ? qm[1] : String(fallbackNo);
    if (keyMap[no]) return keyMap[no].idx;
    if (keyMap[mr(fallbackNo)]) return keyMap[mr(fallbackNo)].idx;
    return -1;
  }
  function explanationHtml(el, keyMap, fallbackNo) {
    var det = el.querySelector('details');
    if (det) {
      var clone = det.cloneNode(true);
      var s = clone.querySelector('summary');
      if (s) s.remove();
      return clone.innerHTML.trim();
    }
    var qm = (el.textContent || '').match(/प्र\.?\s*([०-९0-9]+)/);
    var no = qm ? qm[1] : String(fallbackNo);
    if (keyMap[no]) return keyMap[no].html;
    if (keyMap[mr(fallbackNo)]) return keyMap[mr(fallbackNo)].html;
    return '';
  }
  function stripOptLabel(html) {
    return html.replace(/^\s*(<strong>\s*)?[A-D१-४अबकड]\s*[).।]\s*(<\/strong>)?\s*/, '').trim();
  }
  function parseQDiv(el, keyMap, no) {
    var optEls = el.querySelectorAll(':scope > .opt, :scope .opts-svg > .opt');
    var options = [];
    if (optEls.length) {
      optEls.forEach(function (o) { options.push(stripOptLabel(o.innerHTML)); });
    } else {
      var ol = el.querySelector('ol');
      if (ol) ol.querySelectorAll(':scope > li').forEach(function (li) {
        options.push(stripOptLabel(li.innerHTML));
      });
    }
    var clone = el.cloneNode(true);
    clone.querySelectorAll('details, .opt, ol, .diff').forEach(function (n) { n.remove(); });
    var diffEl = el.querySelector('.diff');
    return {
      stem: clone.innerHTML.trim(),
      options: options,
      answer: parseAnswer(el, keyMap, no),
      expl: explanationHtml(el, keyMap, no),
      diff: (el.getAttribute && el.getAttribute('data-diff')) || (diffEl ? diffEl.textContent.trim() : ''),
      el: el
    };
  }
  function parseIntelLi(el, keyMap, no) {
    var clone = el.cloneNode(true);
    var det = clone.querySelector('details');
    if (det) det.remove();
    var html = clone.innerHTML;
    var parts = html.split(/\(([A-D])\)/);
    /* parts: [stem, 'A', optA, 'B', optB, ...] */
    var options = [];
    for (var i = 2; i < parts.length; i += 2) {
      options.push(parts[i].replace(/&nbsp;/g, ' ').replace(/<br\s*\/?>\s*$/i, '').trim());
    }
    return {
      stem: parts[0].replace(/<br\s*\/?>\s*$/i, '').trim(),
      options: options,
      answer: parseAnswer(el, keyMap, no),
      expl: explanationHtml(el, keyMap, no),
      diff: '',
      el: el
    };
  }
  function noShuffleOptions(q) {
    var texts = q.options.map(textOf);
    if (texts.join(',') === 'A,B,C,D') return true; /* spot-error भाग */
    var joined = texts.join(' ');
    if (/वरील|all of the above|none of the above|दोन्ही|both [a-d] and|वरीलपैकी/i.test(joined)) return true;
    return false;
  }
  function prepare(list) {
    return shuffle(list).map(function (q) {
      var order = q.options.map(function (_, i) { return i; });
      if (!noShuffleOptions(q)) order = shuffle(order);
      return {
        stem: q.stem, expl: q.expl, diff: q.diff, subject: q.subject || '',
        options: order.map(function (i) { return q.options[i]; }),
        answer: order.indexOf(q.answer)
      };
    });
  }

  /* ---------- प्रकरण क्विझ ---------- */
  function buildQuiz(questions, mountBefore, originalNodes) {
    var state = { qs: prepare(questions), pos: 0, picked: {}, streak: 0, bestStreak: 0 };
    var box = document.createElement('section');
    box.className = 'vr-quiz';
    box.setAttribute('aria-label', 'सराव प्रश्न क्विझ');
    mountBefore.parentNode.insertBefore(box, mountBefore);

    function score() {
      var done = 0, right = 0;
      state.qs.forEach(function (q, i) {
        if (state.picked[i] !== undefined) { done++; if (state.picked[i] === q.answer) right++; }
      });
      return { done: done, right: right };
    }
    function render() {
      var q = state.qs[state.pos];
      var sc = score();
      var picked = state.picked[state.pos];
      var locked = picked !== undefined;
      var html = '';
      html += '<div class="vr-quiz-head"><span>📝 प्रश्न ' + mr(state.pos + 1) + ' / ' + mr(state.qs.length) + '</span>' +
        (q.diff ? '<span class="diff">' + esc(q.diff) + '</span>' : '') + '</div>';
      html += '<div class="vr-progress"><div style="width:' + Math.round(sc.done / state.qs.length * 100) + '%"></div></div>';
      html += '<p class="vr-score">✅ बरोबर: ' + mr(sc.right) + ' · सोडवले: ' + mr(sc.done) + '/' + mr(state.qs.length) +
        (state.streak >= 2 ? ' · 🔥 सलग ' + mr(state.streak) + ' बरोबर!' : '') + '</p>';
      html += '<div class="vr-qtext">' + q.stem + '</div><div class="vr-opts">';
      q.options.forEach(function (opt, i) {
        var cls = 'vr-opt';
        if (locked && i === q.answer) cls += ' correct';
        if (locked && i === picked && i !== q.answer) cls += ' wrong vr-shake';
        html += '<button type="button" class="' + cls + '" data-i="' + i + '"' + (locked ? ' disabled' : '') +
          '><span class="vr-letter">' + LETTERS[i] + '</span><span>' + opt + '</span></button>';
      });
      html += '</div>';
      if (locked) {
        var ok = picked === q.answer;
        html += '<div class="vr-feedback ' + (ok ? 'ok' : 'bad') + '">';
        html += '<div class="vr-fb-head">' + (ok
          ? '🎉✅ बरोबर!' + (state.streak >= 3 ? ' 🔥 सलग ' + mr(state.streak) + ' बरोबर — खूप छान!' : '')
          : '😞❌ चूक — बरोबर उत्तर: ' + LETTERS[q.answer] + '. ' + textOf(q.options[q.answer])) + '</div>';
        if (q.expl) html += '<div>' + q.expl + '</div>';
        html += '</div>';
      }
      if (sc.done === state.qs.length) {
        html += '<div class="vr-result"><div class="vr-big">' + mr(sc.right) + ' / ' + mr(state.qs.length) + '</div>' +
          '<p>🎯 सर्व प्रश्न सोडवले! सर्वांत मोठी सलग मालिका: 🔥 ' + mr(state.bestStreak) + '</p></div>';
      }
      html += '<div class="vr-navrow">' +
        '<button type="button" class="vr-btn ghost" data-act="prev"' + (state.pos === 0 ? ' disabled' : '') + '>← मागील प्रश्न</button>' +
        '<button type="button" class="vr-btn ghost" data-act="restart">🔀 पुन्हा सुरू</button>' +
        '<button type="button" class="vr-btn green" data-act="next"' + (state.pos >= state.qs.length - 1 ? ' disabled' : '') + '>पुढील प्रश्न →</button>' +
        '</div>';
      box.innerHTML = html;
      box.querySelectorAll('.vr-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          if (state.picked[state.pos] !== undefined) return; /* lock */
          var i = +b.getAttribute('data-i');
          state.picked[state.pos] = i;
          if (i === q.answer) {
            state.streak++;
            if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          } else {
            state.streak = 0;
          }
          render();
        });
      });
      box.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-act');
          if (act === 'prev' && state.pos > 0) state.pos--;
          if (act === 'next' && state.pos < state.qs.length - 1) state.pos++;
          if (act === 'restart') {
            state.qs = prepare(questions); state.pos = 0; state.picked = {};
            state.streak = 0; state.bestStreak = 0;
          }
          render();
        });
      });
    }
    render();
    /* मूळ प्रश्न यादी तशीच, फक्त बंद तपशीलात */
    if (originalNodes && originalNodes.length) {
      var det = document.createElement('details');
      det.className = 'vr-original';
      det.innerHTML = '<summary>📚 सर्व प्रश्न, उत्तरे व स्पष्टीकरण (मूळ यादी)</summary>';
      box.parentNode.insertBefore(det, box.nextSibling);
      originalNodes.forEach(function (n) { det.appendChild(n); });
    }
    return state;
  }

  function initChapterQuizzes() {
    var keyMap = answerKeyMap();
    var quizzes = [];
    /* .q गट (parent नुसार) */
    var groups = new Map();
    document.querySelectorAll('.q').forEach(function (el) {
      if (!groups.has(el.parentNode)) groups.set(el.parentNode, []);
      groups.get(el.parentNode).push(el);
    });
    groups.forEach(function (els) {
      var qs = els.map(function (el, i) { return parseQDiv(el, keyMap, i + 1); })
        .filter(function (q) { return q.options.length === 4 && q.answer >= 0; });
      if (qs.length >= 2) quizzes.push(buildQuiz(qs, els[0], els.slice()));
    });
    /* Intelligence ol>li गट */
    var liGroups = new Map();
    document.querySelectorAll('li').forEach(function (li) {
      if (li.closest('.q') || li.closest('.vr-quiz')) return;
      if (!li.querySelector('details')) return;
      if (!/\(A\)/.test(li.textContent) || !/\(D\)/.test(li.textContent)) return;
      if (!liGroups.has(li.parentNode)) liGroups.set(li.parentNode, []);
      liGroups.get(li.parentNode).push(li);
    });
    liGroups.forEach(function (els, parent) {
      var qs = els.map(function (el, i) { return parseIntelLi(el, keyMap, i + 1); })
        .filter(function (q) { return q.options.length === 4 && q.answer >= 0; });
      if (qs.length >= 2) quizzes.push(buildQuiz(qs, parent, [parent]));
    });
    /* GK उत्तरतालिका मूळ यादीतच राहू द्या — क्विझनंतर बंद तपशीलात ठेवा */
    document.querySelectorAll('.key').forEach(function (key) {
      var det = document.createElement('details');
      det.className = 'vr-original';
      det.innerHTML = '<summary>🔑 उत्तरतालिका व स्पष्टीकरण (मूळ)</summary>';
      key.parentNode.insertBefore(det, key);
      var prev = det.previousSibling;
      det.appendChild(key);
      if (prev && prev.nodeType === 1 && /^H2$/.test(prev.tagName) && /उत्तर/.test(prev.textContent)) {
        det.insertBefore(prev, key);
      }
    });
    window.VR_QUIZZES = quizzes;
  }

  /* ---------- Mock परीक्षा (१२० मिनिटे) ---------- */
  function initMock() {
    var keyMap = answerKeyMap();
    var els = Array.prototype.slice.call(document.querySelectorAll('.q'));
    var raw = els.map(function (el, i) {
      var q = parseQDiv(el, keyMap, i + 1);
      var sec = el.closest('section');
      var h = sec ? sec.querySelector('h2') : null;
      q.subject = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
      return q;
    }).filter(function (q) { return q.options.length === 4 && q.answer >= 0; });
    if (!raw.length) return;

    var TOTAL_SECONDS = 120 * 60;
    var state = {
      qs: prepare(raw), pos: 0, picked: {}, marked: {},
      remaining: TOTAL_SECONDS, started: false, submitted: false, timerId: null
    };

    var shell = document.createElement('section');
    shell.className = 'vr-quiz vr-mock';
    shell.setAttribute('aria-label', 'Mock परीक्षा');
    var anchor = els[0].closest('section') || els[0];
    anchor.parentNode.insertBefore(shell, anchor);

    /* मूळ प्रश्न + उत्तरतालिका submit नंतरच दिसतील */
    var original = document.createElement('details');
    original.className = 'vr-original vr-mock-original';
    original.style.display = 'none';
    original.innerHTML = '<summary>📚 मूळ प्रश्न व उत्तरतालिका</summary>';
    shell.parentNode.insertBefore(original, shell.nextSibling);
    var seenSections = [];
    els.forEach(function (el) {
      var sec = el.closest('section');
      if (sec && seenSections.indexOf(sec) < 0) { seenSections.push(sec); original.appendChild(sec); }
      else if (!sec) original.appendChild(el);
    });
    document.querySelectorAll('.card.imp').forEach(function (c) {
      if (/उत्तरतालिका/.test(c.textContent)) original.appendChild(c);
    });

    function fmt(sec) {
      var m = Math.floor(sec / 60), s = sec % 60;
      return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    function answeredCount() { return Object.keys(state.picked).length; }

    function render() {
      var q = state.qs[state.pos];
      var html = '';
      html += '<div class="vr-mock-bar"><span>⏱️ उरलेला वेळ</span>' +
        '<span class="vr-timer' + (state.remaining <= 600 && state.started && !state.submitted ? ' low' : '') +
        '" id="vr-timer">' + fmt(state.remaining) + '</span>' +
        '<span class="vr-answered">सोडवले: ' + mr(answeredCount()) + '/' + mr(state.qs.length) + '</span>' +
        (!state.started
          ? '<button type="button" class="vr-btn gold" data-act="start">▶️ मॉक सुरू करा (१२० मिनिटे)</button>'
          : (!state.submitted
            ? '<button type="button" class="vr-btn gold" data-act="submit">📤 Submit करा</button>' : '')) +
        '</div>';
      if (!state.started) {
        html += '<p><b>परीक्षा नियम:</b> ' + mr(state.qs.length) + ' प्रश्न · ' + mr(state.qs.length * 2) +
          ' गुण · १२० मिनिटे. वेळ संपल्यावर परीक्षा आपोआप submit होईल. ' +
          'प्रश्न व पर्यायांचा क्रम प्रत्येक प्रयत्नात random बदलतो. ' +
          'उत्तरे व स्पष्टीकरणे submit नंतरच दिसतील.</p>';
      }
      if (state.submitted) {
        html += resultHtml();
      } else {
        html += '<div class="vr-quiz-head"><span>प्रश्न ' + mr(state.pos + 1) + ' / ' + mr(state.qs.length) + '</span>' +
          (q.subject ? '<span>' + esc(q.subject) + '</span>' : '') +
          (q.diff ? '<span class="diff">' + esc(q.diff) + '</span>' : '') + '</div>';
        html += '<div class="vr-qtext">' + q.stem + '</div><div class="vr-opts">';
        q.options.forEach(function (opt, i) {
          var cls = 'vr-opt' + (state.picked[state.pos] === i ? ' selected' : '');
          html += '<button type="button" class="' + cls + '" data-i="' + i + '"' +
            (!state.started ? ' disabled' : '') +
            '><span class="vr-letter">' + LETTERS[i] + '</span><span>' + opt + '</span></button>';
        });
        html += '</div>';
        html += '<div class="vr-navrow">' +
          '<button type="button" class="vr-btn ghost" data-act="prev"' + (state.pos === 0 ? ' disabled' : '') + '>← मागील</button>' +
          '<button type="button" class="vr-btn ghost" data-act="clear"' + (!state.started ? ' disabled' : '') + '>उत्तर पुसा</button>' +
          '<button type="button" class="vr-btn ghost" data-act="mark"' + (!state.started ? ' disabled' : '') + '>' +
          (state.marked[state.pos] ? '🚩 चिन्ह काढा' : '🚩 तपासणीसाठी चिन्ह') + '</button>' +
          '<button type="button" class="vr-btn green" data-act="next"' +
          (state.pos >= state.qs.length - 1 ? ' disabled' : '') + '>पुढील →</button></div>';
        html += '<h3>प्रश्न पॅलेट</h3><div class="vr-palette">';
        state.qs.forEach(function (_, i) {
          var cls = 'vr-pal' +
            (state.picked[i] !== undefined ? ' answered' : '') +
            (state.marked[i] ? ' marked' : '') +
            (i === state.pos ? ' current' : '');
          html += '<button type="button" class="' + cls + '" data-pal="' + i + '">' + mr(i + 1) + '</button>';
        });
        html += '</div><div class="vr-legend">' +
          '<span><span class="sw" style="background:#177245"></span>सोडवलेला</span>' +
          '<span><span class="sw" style="background:#7c3aed"></span>तपासणीसाठी चिन्ह</span>' +
          '<span><span class="sw" style="background:#fff"></span>न सोडवलेला</span></div>';
      }
      shell.innerHTML = html;
      bind();
    }
    function resultHtml() {
      var right = 0, wrong = 0;
      var bySubject = {};
      state.qs.forEach(function (q, i) {
        var s = q.subject || 'एकूण';
        if (!bySubject[s]) bySubject[s] = { right: 0, total: 0 };
        bySubject[s].total++;
        if (state.picked[i] === q.answer) { right++; bySubject[s].right++; }
        else if (state.picked[i] !== undefined) wrong++;
      });
      var un = state.qs.length - right - wrong;
      var html = '<div class="vr-result"><div class="vr-big">' + mr(right * 2) + ' / ' + mr(state.qs.length * 2) + '</div>' +
        '<p>🎯 गुण (प्रत्येक बरोबर उत्तराला २ गुण)</p>' +
        '<p>✅ बरोबर: ' + mr(right) + ' · ❌ चूक: ' + mr(wrong) + ' · ⬜ न सोडवलेले: ' + mr(un) + '</p>';
      Object.keys(bySubject).forEach(function (s) {
        html += '<p>' + esc(s) + ' — बरोबर ' + mr(bySubject[s].right) + '/' + mr(bySubject[s].total) + '</p>';
      });
      html += '<div class="vr-navrow" style="justify-content:center">' +
        '<button type="button" class="vr-btn gold" data-act="restart">🔀 पुन्हा मॉक द्या (नवा random क्रम)</button></div></div>';
      html += '<h3>📝 उत्तरे व स्पष्टीकरणे</h3>';
      state.qs.forEach(function (q, i) {
        var picked = state.picked[i];
        html += '<div class="vr-review-q"><div class="vr-quiz-head"><span>प्रश्न ' + mr(i + 1) + '</span>' +
          (q.subject ? '<span>' + esc(q.subject) + '</span>' : '') + '</div>' +
          '<div class="vr-qtext">' + q.stem + '</div>';
        q.options.forEach(function (opt, j) {
          var cls = 'vr-opt';
          if (j === q.answer) cls += ' correct';
          else if (j === picked) cls += ' wrong';
          html += '<div class="' + cls + '"><span class="vr-letter">' + LETTERS[j] + '</span><span>' + opt + '</span></div>';
        });
        html += '<div class="vr-feedback ' + (picked === q.answer ? 'ok' : 'bad') + '">' +
          '<div class="vr-fb-head">' + (picked === undefined
            ? '⬜ न सोडवलेला — बरोबर उत्तर: ' + LETTERS[q.answer] + '. ' + textOf(q.options[q.answer])
            : picked === q.answer
              ? '🎉✅ बरोबर!'
              : '😞❌ तुमचे उत्तर: ' + LETTERS[picked] + ' · बरोबर उत्तर: ' + LETTERS[q.answer] + '. ' + textOf(q.options[q.answer])) +
          '</div>' + (q.expl ? '<div>' + q.expl + '</div>' : '') + '</div></div>';
      });
      return html;
    }
    function submit(auto) {
      if (state.submitted) return;
      state.submitted = true;
      if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
      original.style.display = '';
      render();
      shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return auto;
    }
    function tick() {
      state.remaining--;
      var t = shell.querySelector('#vr-timer');
      if (t) {
        t.textContent = fmt(Math.max(0, state.remaining));
        if (state.remaining <= 600) t.classList.add('low');
      }
      if (state.remaining <= 0) submit(true); /* वेळ संपली — auto-submit */
    }
    function start() {
      if (state.started) return;
      state.started = true;
      state.timerId = setInterval(tick, 1000);
      render();
    }
    function bind() {
      shell.querySelectorAll('.vr-opt[data-i]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!state.started || state.submitted) return;
          state.picked[state.pos] = +b.getAttribute('data-i');
          render();
        });
      });
      shell.querySelectorAll('[data-pal]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.pos = +b.getAttribute('data-pal');
          render();
        });
      });
      shell.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-act');
          if (act === 'start') start();
          else if (act === 'prev' && state.pos > 0) { state.pos--; render(); }
          else if (act === 'next' && state.pos < state.qs.length - 1) { state.pos++; render(); }
          else if (act === 'clear') { delete state.picked[state.pos]; render(); }
          else if (act === 'mark') {
            if (state.marked[state.pos]) delete state.marked[state.pos];
            else state.marked[state.pos] = true;
            render();
          } else if (act === 'submit') {
            if (b.getAttribute('data-confirm') === '1') submit(false);
            else {
              b.setAttribute('data-confirm', '1');
              b.textContent = 'नक्की submit करू? (' + mr(answeredCount()) + '/' + mr(state.qs.length) + ' सोडवले) — पुन्हा दाबा';
            }
          } else if (act === 'restart') {
            state.qs = prepare(raw); state.pos = 0; state.picked = {}; state.marked = {};
            state.remaining = TOTAL_SECONDS; state.started = false; state.submitted = false;
            original.style.display = 'none';
            render();
          }
        });
      });
    }
    render();
    window.VR_MOCK = {
      state: state,
      start: start,
      submit: function () { submit(false); },
      setRemaining: function (sec) { state.remaining = sec; },
      tick: tick
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    initChrome();
    var mode = document.body.getAttribute('data-vr-mode');
    if (mode === 'mock') initMock();
    else if (mode === 'chapter') initChapterQuizzes();
  });
})();

/* ---------- Quiz vibration (29 Dec 2026, Karan; fix 1 Jan 2027) ----------
   बरोबर उत्तर: १ वेळा vibrate. चूक उत्तर: २ वेळा fast vibrate.
   सर्व quiz surfaces: homepage, मुख्य quiz, notes-quiz, chapter tests,
   AI Teacher, वनरक्षक, revision overlay.
   Click च्याच क्षणी (bubble phase, page handler नंतर) vibrate करतो —
   setTimeout वर अवलंबून नाही, त्यामुळे फोनवर user-gesture मान्यता मिळते.
   Mock परीक्षेत उत्तर दिसत नाही, म्हणून तिथे vibrate होत नाही.
   बंद करायचे असल्यास: localStorage 'mpsc-vibrate' = 'off' (Settings बटण).
   फोनची vibration setting बंद असल्यास browser आपोआप vibrate करत नाही. */
(function(){
  try{
    if(!navigator.vibrate || window.__mpscVibrate) return;
    window.__mpscVibrate = 1;
    var WRONG = '.fx-wrong,.opt.wrong,.hp-opt.wrong,.vr-feedback.bad,.qs-rev-opt.qs-wrong';
    var RIGHT = '.fx-right,.opt.correct,.opt.right,.hp-opt.correct,.vr-feedback.ok,.qs-rev-opt.qs-right';
    function off(){
      try{ return localStorage.getItem('mpsc-vibrate') === 'off'; }catch(e){ return false; }
    }
    function marked(sel){
      var s = [];
      document.querySelectorAll(sel).forEach(function(el){ s.push(el); });
      return s;
    }
    var pending = null;
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('.opt,.vr-opt,.hp-opt,.qs-rev-opt') : null;
      if(!btn || off()) return;
      if(!pending) return; /* capture वेळी lock होते = review/मागील प्रश्न */
      /* page handler आधीच चालला आहे (bubble phase): नवीन marks लगेच दिसतात.
         आधीचे marks वगळण्यासाठी click-आधीची स्थिती capture phase मध्ये घेतली. */
      var before = pending; pending = null;
      function check(){
        try{
          var bw = before ? before.w : [], br = before ? before.r : [];
          var newW = marked(WRONG).some(function(el){ return bw.indexOf(el) === -1; });
          if(newW){ navigator.vibrate([70, 60, 70]); return true; } /* चूक: २ वेळा fast */
          var newR = marked(RIGHT).some(function(el){ return br.indexOf(el) === -1; });
          if(newR){ navigator.vibrate(90); return true; } /* बरोबर: १ वेळा */
        }catch(err){}
        return false;
      }
      if(!check()) setTimeout(check, 150); /* async render साठी एकच retry */
    }, false);
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('.opt,.vr-opt,.hp-opt,.qs-rev-opt') : null;
      pending = btn && !btn.disabled ? { w: marked(WRONG), r: marked(RIGHT) } : null;
    }, true);
  }catch(e){}
})();
