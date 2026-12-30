#!/usr/bin/env python3
"""Régénère dans index.html la liste des balises <script src> des données.

Usage : python3 tools/build.py [chemin/vers/index.html]

Les balises sont écrites entre les deux commentaires marqueurs
<!-- DATA:BEGIN --> et <!-- DATA:END -->, dans cet ordre :
troops_base.js, troops_new.js, troops_extra_*.js, civs.js, geo.js, puis data/battles/*.js.
Ajouter une bataille revient donc à déposer son fichier dans data/battles/ et à relancer ce script.
"""
import os, re, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
page = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'index.html')
base = os.path.dirname(os.path.abspath(page))
data = os.path.join(base, 'data')

def rel(p):
    return os.path.relpath(p, base).replace(os.sep, '/')

files = []
for name in ['troops_base.js', 'troops_new.js']:
    f = os.path.join(data, name)
    if os.path.exists(f):
        files.append(f)
files += sorted(os.path.join(data, n) for n in os.listdir(data) if re.match(r'^troops_extra_.*\.js$', n))
for name in ['civs.js', 'geo.js']:
    f = os.path.join(data, name)
    if os.path.exists(f):
        files.append(f)
bdir = os.path.join(data, 'battles')
if os.path.isdir(bdir):
    files += sorted(os.path.join(bdir, n) for n in os.listdir(bdir) if n.endswith('.js'))

stamp = time.strftime('%Y%m%d%H%M')
tags = '\n'.join('<script src="%s?v=%s"></script>' % (rel(f), stamp) for f in files)
html = open(page, encoding='utf8').read()
a, b = '<!-- DATA:BEGIN -->', '<!-- DATA:END -->'
if a not in html or b not in html:
    sys.exit('Marqueurs DATA:BEGIN / DATA:END introuvables dans ' + page)
i, j = html.index(a) + len(a), html.index(b)
html = html[:i] + '\n' + tags + '\n' + html[j:]
open(page, 'w', encoding='utf8').write(html)
print('%d fichier(s) de données référencés dans %s' % (len(files), rel(page)))
for f in files:
    print('  ' + rel(f))
