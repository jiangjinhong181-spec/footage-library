const seriesAt=i=>shots[i]?.at(-1)?.series
const groupStart=i=>shots.findIndex(s=>s.at(-1)?.series===seriesAt(i))
const playLabel=()=>v.loop?'Play all '+shots.filter(s=>s.at(-1)?.series===seriesAt(id)).length:'Loop this shot'
const $=s=>document.querySelector(s),v=$('video'),dial=$('#dial'),picker=$('#picker'),grid=$('#grid'),seekBar=$('#seek'),speed=$('.controls select')
const number=i=>String(i+1).padStart(3,'0')
let fps=30, id=-1,lengthF=90,steps=[]
const sound=document.createElement('button')
sound.id='sound';sound.textContent='开声';speed.after(sound)
sound.onclick=()=>{v.muted=!v.muted;sound.textContent=v.muted?'开声':'静音'}
const originalNav=$('nav').innerHTML,source=$('aside .row').innerHTML
function update(){
 const f=Math.min(lengthF-1,Math.floor(v.currentTime*fps+.001))
 for(const bar of [seekBar,$('#dial input')])bar.value=f
 seekBar.style.setProperty('--pos',100*f/(lengthF-1)+'%')
 $('#dial b').style.transform='rotate('+v.currentTime*360*fps/lengthF+'deg)'
 $('output').value=v.currentTime.toFixed(2)+' s'
 steps.forEach((b,i)=>b.classList.toggle('active',f>=(i?+b.dataset.f:0)&&f<+(steps[i+1]?.dataset.f||Infinity)))
 $('#play').textContent=v.paused?'▶':'Ⅱ'
}
function seek(f){v.pause();v.currentTime=Math.min(lengthF-1,Math.max(0,+f))/fps;update()}
function show(i){
 if(!shots[i]||i===id)return
 id=i;picker.value=i
 const [title,type,start,len,desc,tip,...keys]=shots[i],num=number(i)
 const meta=typeof keys.at(-1)==='object'?keys.pop():null
 const landscape=meta?.landscape||['截稿倒计时','AI 婚礼','审美网站'].includes(meta?.series)
 v.style.aspectRatio=landscape?'16/9':''
 fps=meta?.fps||30
 if(!meta) v.loop=true
 $('#sequence').hidden=!meta
 $('#sequence').textContent=playLabel()
 lengthF=len;seekBar.max=$('#dial input').max=len-1
 $('article').classList.toggle('wide',!!i)
 $('header strong').textContent='Footage Library'
 $('h1').textContent=i?title:'双主页';document.title=title+' | Footage Library'
 $('article p').textContent=meta?meta.series+' · '+type+' / '+num:i?'AI 工作台 · '+type+' / '+num:'粉丝指数 · 口播动效 001'
 $('small').textContent=(meta?'Time / ':'播放时间 / ')+Number((len/fps).toFixed(2))+' s'
 $('#note').innerHTML=i?desc+'<p>'+(meta?'Reuse · ':'复用建议　')+tip+'</p>':''
 $('nav').innerHTML=i?'':originalNav
 if(i)for(let n=0;n<keys.length;n+=2){
  const b=document.createElement('button');b.dataset.f=keys[n];b.style.setProperty('--dot',['#83a080','#ddada1','#db9953','#83949e'][n/2]);b.innerHTML=keys[n+1]+'<time>'+(keys[n]/fps).toFixed(2)+' s</time>';$('nav').append(b)
 }
 steps=[...document.querySelectorAll('nav button')];steps.forEach(b=>b.onclick=()=>seek(b.dataset.f))
 const src=i?'clips/'+num+'.mp4':'profiles.mp4'
 $('aside .row').innerHTML=meta?.silent?'<span>1920 × 1080 · '+fps+' fps</span><span>无声 · 无口播字幕</span>':meta?.series==='审美网站'?'<span>1920 × 1080 · 30 fps · 无声</span><a href="https://github.com/jiangjinhong181-spec/footage-library/tree/main/source/design-sites">动效源码 ↗</a>':landscape?'<span>1920 × 1080 · '+fps+' fps</span><span>含原声与字幕</span>':meta?'<span>1440 × 960 · 60 fps</span><span>中文原声与字幕</span>':i?'<span>1440 × 960 · 30 fps</span><span>含原声与字幕</span>':source
 const a=$('.download');a.href=src;a.download=title+'.mp4';a.innerHTML=(meta?'Download':i?'下载片段':'下载原片')+' MP4 <b>↓</b>'
 v.setAttribute('aria-label',title);sound.hidden=!i||meta?.silent||meta?.series==='审美网站'
 v.poster='clips/'+num+'.jpg';v.src=src;v.playbackRate=+speed.value;v.play().catch(()=>{})
 for(const b of grid.children)b.classList.toggle('current',+b.dataset.i===i)
 update()
}
function choose(i){show(i);location.hash=number(i);window.scrollTo(0,0)}
shots.forEach(([title,type,start,len,d,t],i)=>{
 picker.add(new Option(number(i)+'　'+title,i))
 const b=document.createElement('button');b.dataset.i=i;b.dataset.search=[number(i),title,type,d,t,shots[i].at(-1)?.zh,shots[i].at(-1)?.series].join(' ').toLowerCase()
 b.innerHTML='<img alt="" src="clips/'+number(i)+'.jpg"><span><b>'+number(i)+'</b>'+title+'</span>';b.onclick=()=>choose(i);grid.append(b)
})
picker.onchange=()=>choose(+picker.value)
$('input[type=search]').oninput=e=>{for(const b of grid.children)b.style.display=b.dataset.search.includes(e.target.value.toLowerCase().trim())?'':'none'}
for(const bar of [seekBar,$('#dial input')])bar.oninput=()=>seek(bar.value)
function scrub(e){const r=dial.getBoundingClientRect(),angle=Math.atan2(e.clientX-r.left-r.width/2,r.top+r.height/2-e.clientY);seek(Math.round((angle/(2*Math.PI)+1)%1*lengthF))}
dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);scrub(e)}
dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))scrub(e)}
$('#play').onclick=$('.stage').onclick=()=>v.paused?v.play():v.pause()
$('#reset').onclick=()=>{v.currentTime=0;v.play()}
$('#prev').onclick=()=>seek(+seekBar.value-1)
$('#next').onclick=()=>seek(+seekBar.value+1)
speed.onchange=()=>v.playbackRate=Number(speed.value)
onkeydown=e=>{if(!e.target.matches('input,select')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();seek(+seekBar.value+(e.key==='ArrowLeft'?-1:1))}}
onhashchange=()=>{if(location.hash!=='#library')show(+location.hash.slice(1)-1)}
$('#sequence').onclick=()=>{
 v.loop=!v.loop
 $('#sequence').textContent=playLabel()
 if(!v.loop){if(id!==groupStart(id))choose(groupStart(id));else v.currentTime=0;v.play().catch(()=>{})}
}
v.onended=()=>{if(!v.loop&&id>=15){const next=seriesAt(id+1)===seriesAt(id)?id+1:groupStart(id);show(next);history.replaceState(null,'','#'+number(next))}}
show(shots[+location.hash.slice(1)-1]?+location.hash.slice(1)-1:0)
v.onplay=v.onpause=v.onseeked=update
function tick(){if(!v.paused)update();requestAnimationFrame(tick)}tick()
const filters=document.createElement('div');filters.id='filters';grid.before(filters)
let category=seriesAt(id)||'全部'
function filterShots(){
 const query=$('input[type=search]').value.toLowerCase().trim()
 let count=0
 for(const b of grid.children){const match=(category==='全部'||shots[b.dataset.i].at(-1)?.series===category||shots[b.dataset.i][1]===category)&&b.dataset.search.includes(query);b.style.display=match?'':'none';if(match)count++}
 grid.dataset.empty=count?'':'没有匹配的镜头'
}
$('input[type=search]').oninput=filterShots
for(const name of ['全部',...new Set(shots.map(s=>s.at(-1)?.series).filter(Boolean)),...new Set(shots.map(s=>s[1]))]){
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',name===category);b.onclick=()=>{category=name;for(const item of filters.children)item.setAttribute('aria-pressed',item===b);filterShots()};filters.append(b)
}

filterShots()
