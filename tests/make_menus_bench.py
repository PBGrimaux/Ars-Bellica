# Génère tests/menus_bench.html à partir des fichiers de données présents.
import glob,os
R='/home/claude/r'
def rel(p):return '../'+os.path.relpath(p,R)
files=[f for f in sorted(glob.glob(R+'/data/troops_*.js'))]+[R+'/data/civs.js']+sorted(glob.glob(R+'/data/battles/*.js'))
scripts='\n'.join('<script src="%s"></script>'%rel(f) for f in files)
html='''<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Banc des menus</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>body{margin:0;background:#15130e;color:#f0e9da;font:15px Inter,system-ui}</style>
<link rel="stylesheet" href="../menus.css"></head><body>
<p id="game">Faux jeu (derrière le menu)</p>
%s
<script>if(!/nofixture/.test(location.search))document.write('<script src="menus_fixture.js"><\\/script>');</script>
<script>
if(!/nogame/.test(location.search))window.GAME={data:GAMEDATA,launches:[],launch:function(id){this.launches.push(id);document.title='LAUNCH '+id},menu:function(){},settings:{view3d:false,intro:true,speed:1},onEnd:null};
</script>
<script src="../menus.js"></script>
</body></html>'''%scripts
open(R+'/tests/menus_bench.html','w').write(html)
print('bench:',len(files),'fichiers')
