"""Extract supplied prototype art/CSS and literal catalog; never execute its application scripts.
Usage: python3 scripts/import_atlas.py /path/to/prototype.html
The generated literal-only module can be imported to JSON with Node; proposal data is maintained separately.
"""
from pathlib import Path
import re,base64,hashlib,json,sys
root=Path(__file__).resolve().parents[1]
s=Path(sys.argv[1]).read_text()
out=root/'public/assets/atlas';out.mkdir(parents=True,exist_ok=True)
def extract(m):
 mime,encoded=m.group(1),m.group(2)
 ext={'jpeg':'jpg','png':'png','svg+xml':'svg','webp':'webp'}.get(mime,'bin')
 raw=base64.b64decode(encoded)
 name=hashlib.sha256(raw).hexdigest()[:20]+'.'+ext
 (out/name).write_bytes(raw)
 return '/assets/atlas/'+name
clean=re.sub(r'data:image/([a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)',extract,s)
def font(m):
 raw=base64.b64decode(m[1]);name=hashlib.sha256(raw).hexdigest()[:20]+'.ttf';(out/name).write_bytes(raw);return '/assets/atlas/'+name
clean=re.sub(r'data:font/ttf;base64,([A-Za-z0-9+/=]+)',font,clean)
styles='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',clean,re.S))
(root/'client/atlas.css').write_text(styles)
script=re.search(r'<script type="module">(.*?)</script>',clean,re.S).group(1)
parts=[]
for name in ['districts','themes','levels','outfits','avatars','entries']:
 m=re.search(r'const '+name+r' = (\[.*?\]);',script,re.S)
 if not m:raise ValueError(name)
 parts.append('const '+name+' = '+m.group(1)+';')
sheet=re.search(r'const whereToPortraitSheet=(".*?");',script).group(1)
assets=re.search(r'globalThis.atlasOfflineAssets=(\{.*?\});',script).group(1)
parts.extend(['const whereToPortraitSheet='+sheet+';','const assets='+assets+';',"process.stdout.write(JSON.stringify({districts,themes,levels,outfits,avatars,entries,assets}));"])
# Temporary literal-only module, deleted after importing.
(root/'scripts/catalog-literals.tmp.mjs').write_text('\n'.join(parts))
print('Extracted',len(list(out.iterdir())),'unique embedded images; retained original artwork')
