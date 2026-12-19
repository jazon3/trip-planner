"""Builds index.html and sw.js from the templates in src/.
Run: python3 src/build.py [plan-backup.json]
With a backup file, that plan is built in as the starting plan (keep such a build private).
Without one, the app starts empty and you load a plan with Restore backup."""
import hashlib, json, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = lambda *a: os.path.join(root, *a)

seed = None
if len(sys.argv) > 1:
    seed = json.load(open(sys.argv[1], encoding='utf-8'))
    seed = seed.get('plan', seed)
seed_js = json.dumps(seed, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
html = open(p('src', 'index.template.html'), encoding='utf-8').read()
assert html.count('/*SEED*/null') == 1
html = html.replace('/*SEED*/null', seed_js)
open(p('index.html'), 'w', encoding='utf-8').write(html)

files = ['./index.html', './manifest.webmanifest']
for d in ('icons', 'fonts'):
    files += [f'./{d}/{f}' for f in sorted(os.listdir(p(d))) if f.endswith(('.png', '.woff2'))]
h = hashlib.sha256()
for f in files:
    h.update(open(p(f), 'rb').read())
sw = open(p('src', 'sw.template.js'), encoding='utf-8').read()
sw = sw.replace('__VERSION__', h.hexdigest()[:10]).replace('__FILES__', json.dumps(files))
open(p('sw.js'), 'w', encoding='utf-8').write(sw)
print('built', len(html), 'bytes; cache', h.hexdigest()[:10], '; files', files)
