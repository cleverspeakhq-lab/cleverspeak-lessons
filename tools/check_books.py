#!/usr/bin/env python3
"""Check books.json against the lessons page (index.html) and the lesson folders.
Run after any book, unit or lesson change:  python3 tools/check_books.py"""
import json, re, os, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(ROOT, 'books.json'), encoding='utf-8'))
page = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
titles = {m.group(1): html.unescape(m.group(2)).strip() for m in re.finditer(r'<a href="(b\du\dl\d/)">([^<]*)<span>', page)}
units = {html.unescape(u).strip() for u in re.findall(r'<h3 id="[^"]*">([^<]*)</h3>', page)}
BRIT = re.compile(r'\b(colour|favourite|practise|grey|organis|realis|centre|theatre|mum|maths|trousers|rubbish|neighbour|behaviour)\w*', re.I)
errs, seen = [], set()
for b in data['books']:
    for k in ('code', 'name', 'level', 'age_range', 'prior_knowledge', 'cover', 'placement', 'units'):
        if k not in b: errs.append(f"{b.get('code')}: missing {k}")
    if not os.path.exists(os.path.join(ROOT, b['cover'])): errs.append(f"{b['code']}: cover not found {b['cover']}")
    for u in b['units']:
        if u['lessons'] and u['label'] not in units: errs.append(f"{b['code']}: unit label not on lessons page: {u['label']}")
        for l in u['lessons']:
            f = l['folder']; seen.add(f); c = l['code']
            if not os.path.exists(os.path.join(ROOT, f, 'index.html')): errs.append(f"{c}: folder missing {f}")
            if titles.get(f) != l['title']: errs.append(f"{c}: title {l['title']!r} != lessons page {titles.get(f)!r}")
            if not 2 <= len(l['goals']) <= 3: errs.append(f"{c}: needs 2-3 goals")
            for g in l['goals']:
                if not (g.startswith('Practice') or g.startswith('Learn to')): errs.append(f"{c}: goal must start with Practice/Learn to: {g}")
                if re.search(r'your child', g, re.I): errs.append(f"{c}: goal says 'your child'")
            if not 4 <= len(l['key_words']) <= 8: errs.append(f"{c}: needs 4-8 key words")
            if not 2 <= len(l['key_sentences']) <= 4: errs.append(f"{c}: needs 2-4 key sentences")
            for m in BRIT.finditer(json.dumps(l, ensure_ascii=False)): errs.append(f"{c}: British spelling? {m.group(0)}")
for f in titles:
    if f not in seen: errs.append(f"lessons page links {f} but books.json does not list it")
print('\n'.join(errs) or f"books.json OK: {len(seen)} lessons match the lessons page.")
sys.exit(1 if errs else 0)
