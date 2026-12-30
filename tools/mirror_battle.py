#!/usr/bin/env python3
"""Retourne la géométrie d'une bataille pour la jouer depuis l'autre camp.

Usage : python3 tools/mirror_battle.py data/battles/watling.js [> sortie.json]

Le joueur est toujours au sud face au nord. Pour jouer l'autre camp, on fait
tourner tout le champ de bataille d'un demi-tour autour du centre de la carte :
  x' = 1600 - x,  y' = 1000 - y,  angle' = angle + pi  ('N' <-> 'S', 'E' <-> 'W').
Caméras d'intro : tx' = 1600 - tx, tz' = 1000 - tz, yaw' = yaw + pi
(même vue des mêmes choses ; les scènes sont à réécrire pour le nouveau camp).

Le script lit le fichier dans Node (le format est du JavaScript) et écrit un JSON :
  map          relief, rochers, bois, marais, rivière, mer retournés
  deploy       ancienne zone de déploiement du joueur, retournée (devient la zone ennemie)
  newEnemy     anciennes positions du joueur (formation historique) -> positions ennemies, angle 'S' par défaut
  newPlayer    anciennes positions ennemies -> positions du joueur {type:[[x,y,a?],...]}, avec aile d'origine
  playerZone   rectangle englobant newPlayer, avec une marge (base pour la nouvelle zone de déploiement)
  wingsFrom    points 'from' des ailes retournés
  objectivesHold  zones 'hold' retournées
  scenes       caméras, unités (camp échangé), flèches (camp échangé), étiquettes, mêlées retournées
Rien n'est écrit dans le fichier d'origine.
"""
import json, math, subprocess, sys

W, H = 1600, 1000
NODE = r"""
const fs=require('fs'),vm=require('vm');const ctx=vm.createContext({});vm.runInContext('var window=this;',ctx);
vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),ctx);const G=vm.runInContext('window.GAMEDATA',ctx);
const ids=Object.keys(G.battles);process.stdout.write(JSON.stringify(G.battles[ids[0]],(k,v)=>typeof v==='number'&&!isFinite(v)?null:v));
"""

def load(path):
    out = subprocess.run(['node', '-e', NODE, path], capture_output=True, text=True, check=True).stdout
    return json.loads(out)

R = lambda v: round(v, 4) if isinstance(v, float) else v

def mx(x): return W - x
def my(y): return H - y
def pt(p): return [mx(p[0]), my(p[1])] + [R(q) for q in p[2:]]

ANG = {'N': 'S', 'S': 'N', 'E': 'W', 'W': 'E'}
def ang(a, default=None):
    if a is None:
        return default
    if isinstance(a, str):
        return ANG.get(a, a)
    b = a + math.pi
    while b > math.pi: b -= 2 * math.pi
    while b <= -math.pi: b += 2 * math.pi
    return round(b, 4)

def circles(L, n=2):
    """[x,y,...] -> [1600-x, 1000-y, ...] (collines [x,y,sx,sy,h], rochers/bois/marais [x,y,r])."""
    return [[mx(c[0]), my(c[1])] + c[2:] for c in (L or [])]

def mirror_map(m):
    o = dict(m)
    for k in ('hills', 'rough', 'forest', 'marsh'):
        if k in m: o[k] = circles(m[k])
    if m.get('river'):
        o['river'] = dict(m['river'], pts=[pt(p) for p in m['river']['pts']])
    if m.get('sea'):
        e = m['sea']['edge']; f = m['sea']['from']
        o['sea'] = {'edge': ANG[e], 'from': (W - f) if e in 'EW' else (H - f)}
    return o

def mirror_rect(d):
    return {'x0': W - d['x1'], 'y0': H - d['y1'], 'x1': W - d['x0'], 'y1': H - d['y0']}

def mirror_unit(u):
    o = dict(u)
    o['x'], o['y'] = mx(u['x']), my(u['y'])
    if 'a' in u: o['a'] = ang(u['a'])
    if u.get('from'): o['from'] = pt(u['from'])
    if 'side' in u: o['side'] = 'enemy' if u['side'] == 'player' else 'player'
    return o

def mirror_cam(c):
    o = dict(c)
    o['tx'], o['tz'] = mx(c['tx']), my(c['tz'])
    if 'yaw' in c: o['yaw'] = round(c['yaw'] + math.pi, 4)
    return o

def mirror_scene(s):
    o = {'d': s.get('d'), 'txt_orig': s.get('txt')}
    if s.get('cam'): o['cam'] = mirror_cam(s['cam'])
    if s.get('keys'): o['keys'] = [[k[0], mirror_cam(k[1])] for k in s['keys']]
    for k in ('fog',):
        if k in s: o[k] = s[k]
    if s.get('clash'): o['clash'] = [pt(p) for p in s['clash']]
    if s.get('labels'): o['labels'] = [dict(l, x=mx(l['x']), y=my(l['y'])) for l in s['labels']]
    if s.get('arrows'):
        o['arrows'] = [dict(a, side='enemy' if a.get('side') == 'player' else 'player', pts=[pt(p) for p in a['pts']]) for a in s['arrows']]
    if s.get('units'): o['units'] = [mirror_unit(u) for u in s['units']]
    return o

def main(path):
    b = load(path)
    res = {'source': b.get('id'), 'note': 'Géométrie retournée d\'un demi-tour (x\'=1600-x, y\'=1000-y, angle+pi).'}
    res['map'] = mirror_map(b.get('map', {}))
    res['deploy'] = mirror_rect(b.get('deploy') or {'x0': 60, 'y0': 640, 'x1': 1540, 'y1': 980})
    # anciennes positions du joueur -> ennemi
    ne = []
    for fk, f in (b.get('formations') or {}).items():
        for typ, L in (f.get('s') or {}).items():
            for p in L:
                ne.append({'type': typ, 'x': mx(p[0]), 'y': my(p[1]), 'a': ang(p[2]) if len(p) > 2 else 'S', 'formation': fk})
    res['newEnemy'] = ne
    # anciennes positions ennemies -> joueur
    npl = {}
    xs, ys = [], []
    for u in b.get('enemy', []):
        a = ang(u.get('a'), None)
        q = [mx(u['x']), my(u['y'])]
        if a not in (None, 'N'):
            q.append(a if not isinstance(a, str) else {'N': -math.pi / 2, 'S': math.pi / 2, 'E': 0, 'W': math.pi}[a])
        npl.setdefault(u['type'], []).append(q)
        xs.append(q[0]); ys.append(q[1])
    res['newPlayer'] = npl
    res['newPlayerWings'] = [{'type': u['type'], 'wing': u.get('wing'), 'x': mx(u['x']), 'y': my(u['y'])} for u in b.get('enemy', [])]
    if xs:
        res['playerZone'] = {'x0': max(20, min(xs) - 80), 'y0': max(0, min(ys) - 60), 'x1': min(W - 20, max(xs) + 80), 'y1': min(H - 10, max(ys) + 60)}
    res['wingsFrom'] = {k: pt(w['from']) for k, w in (b.get('wings') or {}).items() if w.get('from')}
    res['objectivesHold'] = [dict(o, x=mx(o['x']), y=my(o['y'])) for o in b.get('objectives', []) if o.get('k') == 'hold' and 'x' in o]
    res['scenes'] = [mirror_scene(s) for s in (b.get('intro') or {}).get('scenes', [])]
    json.dump(res, sys.stdout, ensure_ascii=False, indent=1)
    sys.stdout.write('\n')

if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
