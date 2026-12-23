"""Build the app and put the result at the top of the repository, where GitHub Pages serves it.

Run from anywhere:  python3 app/tools/build.py
Needs the app's packages installed once:  cd app && pnpm install
"""
import hashlib, json, os, shutil, subprocess, sys

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(APP)
DIST = os.path.join(APP, 'dist')
# What the build owns at the top of the repository. Only these are replaced.
OWNED = ['index.html', 'sw.js', 'manifest.webmanifest', 'assets', 'icons', 'fonts']

subprocess.run(['npx', 'vite', 'build', '--base', './', '--outDir', DIST, '--emptyOutDir'], cwd=APP, check=True)

files = []
for base, _, names in os.walk(DIST):
    for n in sorted(names):
        rel = os.path.relpath(os.path.join(base, n), DIST).replace(os.sep, '/')
        if rel == 'sw.js' or rel.endswith('.txt'):
            continue
        files.append('./' + rel)
files.sort(key=lambda f: (f != './index.html', f))
# The seasonal paintings are big and rarely change, so they're kept apart: an update never waits for them or fetches them again.
pics = [f for f in files if f.startswith('./assets/seasons/')]
files = [f for f in files if f not in pics]
ph = hashlib.sha256()
for f in pics:
    ph.update(f.encode()); ph.update(open(os.path.join(DIST, f[2:]), 'rb').read())
h = hashlib.sha256()
for f in files:
    h.update(f.encode()); h.update(open(os.path.join(DIST, f[2:]), 'rb').read())
sw = open(os.path.join(APP, 'tools', 'sw.template.js'), encoding='utf-8').read()
h.update(sw.encode())  # a change to the offline worker alone is a new version too
version = h.hexdigest()[:10]
open(os.path.join(DIST, 'sw.js'), 'w', encoding='utf-8').write(sw.replace('__VERSION__', version).replace('__PICHASH__', ph.hexdigest()[:10]).replace('__PICS__', json.dumps(pics)).replace('__FILES__', json.dumps(files, indent=1)))

for name in OWNED:
    p = os.path.join(ROOT, name)
    if os.path.isdir(p): shutil.rmtree(p)
    elif os.path.exists(p): os.remove(p)
for name in OWNED:
    s = os.path.join(DIST, name)
    if os.path.isdir(s): shutil.copytree(s, os.path.join(ROOT, name))
    elif os.path.exists(s): shutil.copy2(s, os.path.join(ROOT, name))
print(f'built version {version}: {len(files)} files cached for offline use, {len(pics)} paintings kept apart')
