"""Turns the content/ folder into data.js. Run: python build.py"""
import json, re, hashlib
from pathlib import Path
from urllib.parse import quote
ROOT=Path(__file__).parent; C=ROOT/'content'
IMAGES={f.name:quote(f.relative_to(ROOT).as_posix()) for f in C.rglob('*') if f.suffix.lower() in ('.png','.jpg','.jpeg','.gif','.webp')}
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-') or hashlib.md5(s.encode()).hexdigest()[:8]
def read(f):
    t=f.read_text(encoding='utf-8-sig').replace('\r\n','\n'); meta={}
    m=re.match(r'---\n(.*?)\n---\n?',t,re.S)
    if m:
        for line in m[1].split('\n'):
            if ':' in line:
                k,v=line.split(':',1); meta[k.strip()]=v.strip().strip('"\'')
        t=t[m.end():]
    def img(name): return IMAGES.get(Path(name).name, name)
    t=re.sub(r'!\[[^\]]*\]\(file:[^)]*\)','*(screenshot not added yet)*',t)
    t=re.sub(r'!\[\[([^\]|]+)(\|[^\]]*)?\]\]',lambda m:f'![]({img(m[1])})' if Path(m[1]).name in IMAGES else '*(screenshot not added yet)*',t)          # Obsidian images
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]+)\]\]',r'\1',t)                              # wiki links
    t=re.sub(r'!\[([^\]]*)\]\((?!http)([^)]+)\)',lambda m:f'![{m[1]}]({img(m[2].replace("%20"," "))})',t)
    meta.setdefault('title',f.stem); meta['body']=t
    if meta.get('image') in IMAGES: meta['image']=IMAGES[meta['image']]
    return meta
def section(name):
    out=[]
    for d in sorted((C/name).iterdir()):
        if not (d/'card.md').exists(): continue
        card=read(d/'card.md'); card['id']=slug(d.name)
        notes=[dict(read(f),id=slug(f.relative_to(d).with_suffix('').as_posix()),dirs=list(f.relative_to(d).parts[:-1])) for f in d.rglob('*.md') if f!=d/'card.md']
        notes.sort(key=lambda n:(n['dirs'][:1],int(n.get('order') or 99),n['title']))
        card['notes']=[n for n in notes if n.get('draft')!='true']
        out.append(card)
    return sorted(out,key=lambda c:int(c.get('order') or 99))
data={'profile':read(C/'profile.md'),'paths':section('paths'),'courses':section('courses')}
(ROOT/'data.js').write_text('const SITE='+json.dumps(data,ensure_ascii=False)+';',encoding='utf-8')
print('data.js updated')
