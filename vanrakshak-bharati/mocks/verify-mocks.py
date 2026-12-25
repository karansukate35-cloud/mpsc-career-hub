#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Mock 1-20 स्वतंत्र तपासणी (Task C). चालवा: python3 mocks/verify-mocks.py"""
import re, html, glob, os, collections, sys
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def strip(s): return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()
checks = 0; fails = []
def chk(cond, msg):
    global checks; checks += 1
    if not cond: fails.append(msg)

ALLOWED_EN = {'Tectona','grandis','Santalum','album','GST','ISRO','RTE','SI','pH','LCM','HCF','NPK','UV','CO','CH','NaCl'}
all_stems = []
diff_total = collections.Counter(); hard_sec = collections.Counter()
for mi in range(1, 21):
    path = os.path.join(BASE, "mocks", f"mock-{mi:02d}.html")
    t = open(path, encoding="utf-8").read()
    chk("�" not in t, f"mock{mi} replacement char")
    chk(t.count("<div class='q'") == 60, f"mock{mi} q count {t.count(chr(60)+'div')}")
    chk(t.count("<svg") >= 10, f"mock{mi} svg count {t.count('<svg')}")
    # answer key
    key = re.findall(r"<td>[०-९]+\. ([A-D])</td>", t)
    chk(len(key) == 60, f"mock{mi} answer key {len(key)}")
    bal = collections.Counter(key)
    chk(all(bal[L] == 15 for L in "ABCD"), f"mock{mi} balance {dict(bal)}")
    qs = list(re.finditer(r"<div class='q' data-q='(\d+)' data-answer='([A-D])' data-diff='([^']+)'>(.*?)</details></div>", t, re.S))
    chk(len(qs) == 60, f"mock{mi} parsed {len(qs)}")
    for idx, m in enumerate(qs):
        qno, ans, diff, body = int(m.group(1)), m.group(2), m.group(3), m.group(4)
        chk(qno == idx+1, f"mock{mi} qno {qno}")
        chk(ans == key[idx], f"mock{mi} q{qno} key mismatch")
        chk(diff in ('सोपा','मध्यम','कठीण'), f"mock{mi} q{qno} diff {diff}")
        diff_total[diff] += 1
        sec = idx//15
        if diff == 'कठीण': hard_sec[sec] += 1
        qtext = strip(re.search(r"<strong>(.*?)</strong>", body, re.S).group(1))
        all_stems.append(re.sub(r"^प्र\.[०-९]+\s*", "", qtext))
        opts_raw = re.findall(r"<p class='opt'>(.*?)</p>", body, re.S)
        chk(len(opts_raw) == 4, f"mock{mi} q{qno} opts {len(opts_raw)}")
        chk(len(set(opts_raw)) == 4, f"mock{mi} q{qno} duplicate opts")
        # details मधील उत्तर अक्षर
        dm = re.search(r"बरोबर उत्तर: <strong>([A-D])\)", body)
        chk(dm and dm.group(1) == ans, f"mock{mi} q{qno} details answer")
        # GK विभागात इंग्रजी वाक्ये नसावीत
        if sec == 2:
            text = strip(body)
            words = [w for w in re.findall(r"[A-Za-z]{4,}", text) if w not in ALLOWED_EN]
            chk(not words, f"mock{mi} GK q{qno} English words {words[:5]} :: {qtext[:80]}")
        # मराठी विभाग देवनागरीत
        if sec == 0:
            chk(bool(re.search(r"[ऀ-ॿ]", qtext)), f"mock{mi} Marathi q{qno} no Devanagari")
    # दुवे
    for href in re.findall(r"href='([^']+)'", t):
        if href.startswith("http"): continue
        target = os.path.normpath(os.path.join(BASE, "mocks", href))
        chk(os.path.exists(target), f"mock{mi} broken link {href}")

# duplicate stems
c = collections.Counter(all_stems)
dups = {k:v for k,v in c.items() if v > 1}
print(f"एकूण प्रश्न: {len(all_stems)}, वेगळे प्रश्नवाक्य: {len(c)}, duplicate stems: {len(dups)}")
for k,v in list(dups.items())[:10]: print(" DUP", v, k[:100])
print("कठीणता:", dict(diff_total), "| विभागानुसार कठीण (मराठी/English/GK/बुद्धिमत्ता):",
      [hard_sec[i] for i in range(4)])

# template pattern मोजणी: pattern >=10 वेळा येणारे प्रश्न
def pattern(q):
    q = re.sub(r"‘[^’]*’", "‘X’", q); q = re.sub(r"'[^']*'", "'X'", q)
    q = re.sub(r"[0-9०-९]+", "N", q)
    return q
pc = collections.Counter(pattern(q) for q in all_stems)
template_qs = sum(v for v in pc.values() if v >= 10)
print(f"Template-pattern प्रश्न (pattern ≥१० वेळा): {template_qs}/1200")
for p,v in pc.most_common(12): print(f"  {v}× {p[:90]}")

# अशाब्दिक सराव पान
p = os.path.join(BASE, "intelligence", "extra-04-nonverbal-svg.html")
t = open(p, encoding="utf-8").read()
chk(t.count("<div class='q'") == 25, "nonverbal practice q count")
chk(t.count("<svg") >= 100, f"nonverbal practice svg {t.count('<svg')}")
for kind in ["आरसा प्रतिमा","पाण्यातील प्रतिमा","आकृती-मालिका","लपलेली आकृती","कागद घडी-छिद्र"]:
    chk(t.count(kind) >= 5, f"nonverbal kind {kind}")

print(f"\nतपासण्या: {checks}, अपयश: {len(fails)}")
for f in fails[:40]: print("FAIL:", f)
sys.exit(1 if fails else 0)
