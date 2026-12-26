const $=s=>document.querySelector(s), esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// keep the note's own spacing: single line breaks stay, extra blank lines stay
const gaps=t=>t.split(/(^[ \t]*```[\s\S]*?^[ \t]*```)/m).map((x,i)=>i%2?x:x.replace(/==(?=\S)([^=`\n]*[^=`\s])==/g,'<mark>$1</mark>').replace(/\n{3,}/g,m=>'\n\n'+'<br>\n\n'.repeat(m.length-2))).join('');
// each line gets its own direction: any Arabic makes it right-to-left, code stays left-to-right
const dirOf=e=>/[\u0600-\u06FF]/.test(e.textContent)?'rtl':'ltr';
const md=t=>{const box=document.createElement('div');box.innerHTML=DOMPurify.sanitize(marked.parse(gaps(t||''),{breaks:true}));
box.querySelectorAll('p').forEach(p=>{p.innerHTML=p.innerHTML.split(/<br\s*\/?>/).map(l=>`<span class="line">${l||'<br>'}</span>`).join('')});
box.querySelectorAll('.line,li,h1,h2,h3,h4,ul,ol,blockquote,table').forEach(e=>e.dir=dirOf(e));
// code-only sub-lists inside an Arabic list follow the list they belong to
box.querySelectorAll('li ul,li ol,li li').forEach(e=>{const t=e.cloneNode(true);t.querySelectorAll('code').forEach(c=>c.remove());if(!/[A-Za-z\u0600-\u06FF]/.test(t.textContent)&&dirOf(e.parentElement.closest('li'))==='rtl')e.dir='rtl'});
box.querySelectorAll('pre,code').forEach(e=>e.dir='ltr');return box.innerHTML};
const {profile:p,paths,courses}=SITE, all=[...paths,...courses];
const split=c=>`<article class="split"><div class="art${c.image?' pic':''}" ${c.image?`style="background-color:${esc(c.bg||'#141d2b')};background-image:url('${c.image}')"`:''}>${c.image?'':`<b>${esc(c.short||c.title)}</b>`}</div>
<div class="info"><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p><a class="btn" href="#${c.id}">Open</a></div></article>`;
// round profile buttons; swap any file in assets/icons/ to change its picture
const icons=p=>['github','linkedin','email','discord'].filter(k=>p[k]).map(k=>{const name={github:'GitHub',linkedin:'LinkedIn',email:'Email',discord:'Discord'}[k];
return `<a class="icon" href="${k=='email'&&!p[k].startsWith('mailto:')?'mailto:':''}${esc(p[k])}" ${k=='email'?'':'target="_blank" rel="noopener"'} aria-label="${name}" title="${name}"><img src="assets/icons/${k}.svg" alt=""></a>`}).join('');
const first=paths.find(c=>c.featured)||paths[0];
$('.hero').innerHTML=`<div class="me"><img src="assets/pinkther.jpg" alt="pinkther avatar"><h1>${esc(p.title)}<small>(${esc(p.handle)})</small></h1><p>${esc(p.body)}</p>
<div class="links">${icons(p)}</div></div>${first?split(first):''}`;
$('#paths').innerHTML=paths.filter(c=>c!==first).map(c=>`<section class="track">${split(c)}</section>`).join('');
$('.grid').innerHTML=courses.map(c=>`<article class="course"><div class="cover" ${c.image?`style="background-image:url('${c.image}')"`:''}>${c.image?'':`<b>${esc(c.short||c.title)}</b>`}</div>
<div><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>${c.note?`<p class="status">${esc(c.note)}</p>`:''}<a class="btn" href="#${c.id}">Videos summary</a></div></article>`).join('');
$('footer').textContent=p.title+' · '+p.handle;
const d=$('dialog'), video=u=>{const m=(u||'').match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);return m?`<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Video" allowfullscreen></iframe>`:''};
// modules and their folders open like a file browser, and stay open when you come back
const opened=new Set();
function tree(c,notes,path){const d=path.length, seen=new Set();
  return notes.map(x=>{if(x.dirs.length===d)return `<a class="file" href="#${c.id}--${x.id}">${esc(x.title)}</a>`;
    const name=x.dirs[d]; if(seen.has(name))return ''; seen.add(name);
    const sub=[...path,name], key=c.id+'/'+sub.join('/');
    return `<details data-key="${esc(key)}" ${opened.has(key)?'open':''}><summary>${esc(name)}</summary><div>${tree(c,notes.filter(y=>y.dirs[d]===name),sub)}</div></details>`}).join('')}
addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.key;if(k)e.target.open?opened.add(k):opened.delete(k)},true);
function route(){
  const [cid,nid]=location.hash.slice(1).split('--'), c=all.find(x=>x.id===cid);
  if(!c){d.close();return}
  const n=c.notes.find(x=>x.id===nid);
  $('#view').innerHTML=n?`<a href="#${c.id}">Back to ${esc(c.title)}</a><h2>${esc(n.title)}</h2>${video(n.video)}<div class="md">${md(n.body)}</div>`
  :`<h2>${esc(c.title)}</h2><div class="md">${md(c.body)}</div>${c.notes.length?tree(c,c.notes,[]):'<p>Write-ups are coming soon.</p>'}`;
  if(n){const k=c.notes.indexOf(n);$('#view').innerHTML+=`<p class="links">${[[k-1,'Previous'],[k+1,'Next']].map(([q,l])=>c.notes[q]?`<a class="btn" href="#${c.id}--${c.notes[q].id}">${l}: ${esc(c.notes[q].title)}</a>`:'').join('')}</p>`}
  if(!d.open)d.showModal(); d.scrollTop=0;
}
const shut=()=>{history.pushState('',document.title,location.pathname+location.search);d.close()};
$('.close').onclick=shut; d.addEventListener('cancel',e=>{e.preventDefault();shut()});
addEventListener('hashchange',route); route();

const cv=$('#net'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,pts;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(80,W*H/17000|0)},()=>({x:Math.random()*W,y:Math.random()*H,u:Math.random()*.3-.15,v:Math.random()*.3-.15}));draw()}
function draw(){g.clearRect(0,0,W,H);pts.forEach((a,i)=>{if(!still){a.x=(a.x+a.u+W)%W;a.y=(a.y+a.v+H)%H}
g.fillStyle='#ff1493aa';g.fillRect(a.x-1.5,a.y-1.5,3,3);
for(const b of pts.slice(i+1)){const r=Math.hypot(a.x-b.x,a.y-b.y);if(r<140){g.strokeStyle=`rgba(255,20,147,${.22*(1-r/140)})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}})}
addEventListener('resize',size);size();if(!still)(function loop(){draw();requestAnimationFrame(loop)})();
