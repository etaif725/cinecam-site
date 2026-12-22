const $=id=>document.getElementById(id), make=(tag,txt='',cls='')=>{const node=document.createElement(tag);node.textContent=txt;node.className=cls;return node},
btn=(label,fn)=>{let b=make('button',label);b.onclick=fn;return b},pad=n=>String(n).padStart(2,'0');
const posterKey=i=>i===33?'flying-drone':files[i];
const sourceFor=i=>replacements[files[i]];
function art(i,mode=''){
 const e=new Image();e.className='art';e.alt=files[i].replace(/-/g,' ');
 if(mode==='thumb')e.loading='lazy';
 if(mode!=='hold')e.src='media/'+posterKey(i)+'.png';return e
}
// Start the artwork interval only after the poster is visible and decoded.
const clipFor=key=>(demoSets[key]&&demoSets[key][0][1])||demoFiles[key]||'';
const frameSrc=name=>'media/'+String(name).replace(/\.(mp4|webm)$/i,'.jpg');
function feature(host,i,mode,report=()=>{}){
 const key=files[i],set=mode==='demo'&&demoSets[key];
 let file=(mode==='demo'&&clipFor(key))||sourceFor(i),video=/\.(webm|mp4)(?:[?#]|$)/i.test(file||'');
 const poster=art(i,video&&mode==='demo'?'hold':''),stillLabel=video&&mode==='demo'?'Preview':'Concept art';
 if(video&&mode==='demo')poster.src=frameSrc(file);
 host.prepend(poster);report(stillLabel);
 if(!file)return ()=>{};
 const clip=make(video?'video':'img','','art capture'),manual=mode==='demo'&&video;
 let visible=false,ready=false,elapsed=false,started=false,shown=false,failed=false,timer,disposed=false,play;
 const player=mode==='demo',button=$('replay');
 if(video){clip.muted=true;clip.loop=true;clip.playsInline=true;clip.controls=mode!=='tile';clip.preload=manual?'none':'auto'}
 else clip.alt=key.replace(/-/g,' ')+' gameplay';
 function show(){
  if(!ready||!visible||!elapsed||disposed||failed||shown)return;
  shown=true;clip.classList.add('playing');poster.classList.add('covered');
  if(play)play.hidden=true;
  if(video)clip.play().catch(()=>{if(mode==='tile'&&visible)reset()});
  report('Gameplay');
  if(player){button.hidden=false;button.textContent=manual?'Still':'Artwork'}
 }
 function reset(){
  shown=false;elapsed=false;clearTimeout(timer);clip.classList.remove('playing');poster.classList.remove('covered');
  if(video)clip.pause();
  if(play){play.hidden=false;play.disabled=false;play.textContent='▶';play.classList.remove('loading')}
  report(stillLabel);
  if(player)button.hidden=true;
 }
 function load(){
  ready=false;shown=false;failed=false;
  if(!clip.isConnected)poster.after(clip);
  clip.onerror=()=>{if(disposed)return;failed=true;reset();clip.remove()};
  clip[video?'onloadeddata':'onload']=()=>{ready=true;show()};
  if(video)clip.preload='auto';
  clip.src='media/'+file;
  if(video){clip.load();const kick=clip.play();if(kick&&kick.then)kick.then(()=>{ready=true;show()}).catch(()=>{})}
 }
 function begin(){
  if(disposed||failed||!visible||!poster.naturalWidth||started)return;
  started=true;
  if(manual){
   button.hidden=true;
   button.onclick=()=>{if(shown)reset()};
   return
  }
  if(player)button.onclick=()=>{if(shown)reset();else{elapsed=true;show()}};
  if(motion.reduce.matches&&player){button.hidden=false;button.textContent='Play demo'}
  else if(!motion.reduce.matches||mode==='viewer')timer=setTimeout(()=>{elapsed=true;show()},1500);
  else return;
  load();
 }
 if(manual){
  play=document.createElement('button');play.type='button';play.className='playClip';play.setAttribute('aria-label','Play');play.textContent='▶';
  play.onclick=e=>{
   e.stopPropagation();if(shown)return;
   visible=true;elapsed=true;play.classList.add('loading');play.disabled=true;
   if(!started){started=true;button.hidden=true;button.onclick=()=>{if(shown)reset()}}
   load()
  };
  poster.addEventListener('click',play.onclick);
  host.append(play);
  if(set&&set.length>1){
   const pick=document.createElement('div');pick.className='clipPick';
   set.forEach(([label,name],n)=>{
    const b=document.createElement('button');b.type='button';b.textContent=label;if(!n)b.className='on';
    b.onclick=e=>{e.stopPropagation();if(file===name)return;file=name;poster.src=frameSrc(name);pick.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.className='on';reset();clip.removeAttribute('src');clip.load()};
    pick.append(b)
   });
   host.append(pick)
  }
 }
 const observer=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(!visible){if(video)clip.pause();if(!manual&&!shown&&started&&!elapsed&&!motion.reduce.matches){clearTimeout(timer);timer=null}return}
  if(!manual&&started&&!timer&&!elapsed&&!motion.reduce.matches)timer=setTimeout(()=>{elapsed=true;show()},1500);
  begin();if(!manual)show();if(video&&shown&&visible)clip.play().catch(()=>{});
 },{threshold:.05});
 poster.onload=begin;observer.observe(host);
 return ()=>{disposed=true;observer.disconnect();clearTimeout(timer);poster.onload=null;clip.onerror=null;
  if(video){clip.pause();clip.removeAttribute('src');clip.load()}clip.remove()}
}
let clearDemo=()=>{},clearView=()=>{},tiles=[];
if(releaseURL){$('get').href=releaseURL;$('get').textContent='Releases ↗'}
let heroIndex=0,heroTimer,heroRequest=0,heroVisible=true,paused=false;
const reelOrder=[31,29,27,10,0,25,26,4,8,17,32,24,5,11,3,9,1,6,7,2,12,13,14,15,16,18,19,20,21,22,23,28,30];
function scheduleHero(){
 clearTimeout(heroTimer);
 const stop=paused||motion.reduce.matches;
 $('hero').classList.toggle('heroPaused',stop);
 $('pauseMotion').hidden=motion.reduce.matches;
 $('pauseMotion').textContent=stop?'▶':'Ⅱ';
 $('pauseMotion').setAttribute('aria-label',stop?'Resume hero slideshow':'Pause hero slideshow');
 if(!stop&&heroVisible&&!document.hidden)heroTimer=setTimeout(()=>hero(1),5500)
}
function hero(d){
 const request=++heroRequest,order=document.body.classList.contains('classic')?reelOrder.slice(1).concat(31):reelOrder;
 heroIndex=(heroIndex+d+order.length)%order.length;
 const festive=document.body.classList.contains('newyear')&&heroIndex===0;const id=order[heroIndex],next=new Image(),sky=$('sky');
 clearTimeout(heroTimer);
 next.className='art';next.alt='';
 next.onload=()=>{
  if(request!==heroRequest)return;
  const old=sky.lastElementChild;
  if(old)sky.replaceChildren(old);
  sky.append(next);
  const label=festive?'New Year 2027':files[id].replace(/-/g,' ');
  $('scene').textContent=pad(heroIndex+1)+' / '+label;
  if(old&&!motion.reduce.matches&&!paused){
   const fade=motion.animate(next,[{opacity:0},{opacity:1}],950);
   if(fade)fade.onfinish=()=>old.remove();else old.remove();
   motion.animate($('scene'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],520)
  }else old?.remove();
  scheduleHero()
 };
 next.onerror=()=>{if(request===heroRequest)scheduleHero()};
 next.src=festive?'media/ny-hero.png':'media/'+files[id]+'.png'
}
$('pauseMotion').onclick=()=>{paused=!paused;for(const a of $('sky').getAnimations?.({subtree:true})||[])paused?a.pause():a.play();scheduleHero()};
$('hp').onclick=()=>hero(-1);$('hn').onclick=()=>hero(1);motion.swipe($('hero'),hero);
document.addEventListener('visibilitychange',scheduleHero);
motion.reduce.addListener(scheduleHero);
new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;scheduleHero()}).observe($('hero'));
const track=document.querySelector('.tickerTrack'),repeat=track.firstElementChild.cloneNode(true);
repeat.setAttribute('aria-hidden','true');track.append(repeat);
function setTheme(name){
 saveTheme(name);
 const reg=name!=='Christmas';
 document.body.classList.toggle('newyear',name==='New Year');
 document.body.classList.toggle('classic',reg);
 document.querySelectorAll('.wordmark').forEach(x=>x.src=themeLogo(name));
 $('season').textContent=({'New Year':'✦ 2027','CineCam':'✦ CineCam','Christmas':'❄ Christmas'})[name];
 $('season').title='Switch to '+seasons[(seasons.indexOf(name)+1)%3];
 heroIndex=0;hero(0)
}
let selectedDemo=0;
const screenBox=$('screenBox'),statusLine=$('clipState');
function chooseDemo(i){
 clearDemo();$('replay').hidden=true;screenBox.replaceChildren();
 selectedDemo=i;
 if(i>=0){const reel=$("reel"),item=reel.children[i];if(reel.scrollWidth>reel.clientWidth)reel.scrollLeft=item.offsetLeft-(reel.clientWidth-item.offsetWidth)/2}
 const trailer=i===-1,poster='media/'+(document.body.classList.contains('classic')?'Regular':'Christmas')+'.png';
 const [name,d,h,f,x,t]=trailer?['CineCam 2.0']:presets[i];
 $('shot').textContent=name;
 $('type').textContent=trailer?'Official trailer':pad(i+1)+' / '+pad(presets.length)+'   ·   '+['Chase','Elevated','Chase','Rider','Rider','Rider','Aerial','Aerial','Aerial','Chase'][i];
 const stats=$('numbers');stats.replaceChildren();stats.hidden=trailer;
 if(!trailer)for(const [label,val] of [['Distance',d+' ft'],['Height',h+' ft'],['FOV',f+'°'],['Effects',x+'×']]){
  const cell=make('div');cell.append(make('small',label),make('strong',val));stats.append(cell)
 }
 $('feel').textContent=trailer?'See the camera in action across Vice City.':t;

 [...$('reel').children].forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});
 $('trailer').setAttribute('aria-pressed',trailer);
 motion.reveal($('shot'));
 if(!trailer){
  clearDemo=feature(screenBox,angles[i],'demo',label=>statusLine.textContent=label);
  motion.pan(screenBox.firstElementChild);return
 }
 const still=new Image();still.src=poster;still.alt='CineCam 2.0';screenBox.append(still);
 statusLine.textContent='Trailer coming soon';
 if(trailerFile){
  const v=make('video');v.controls=true;v.playsInline=true;v.poster=poster;
  v.onerror=()=>{if(v.isConnected){screenBox.replaceChildren(still);statusLine.textContent='Trailer unavailable'}};
  v.src='media/'+trailerFile;screenBox.replaceChildren(v);statusLine.textContent='Trailer';
  clearDemo=()=>v.pause()
 }
}
presets.forEach(([name],i)=>{
 const b=btn('',()=>chooseDemo(i)),img=new Image(),frame=clipFor(files[angles[i]]);img.alt='';img.src=frame?frameSrc(frame):'media/'+posterKey(angles[i])+'.png';img.loading='lazy';
 const still=make('div','','still');still.append(img);
 if(clipFor(files[angles[i]]))still.append(make('i','▶','reelPlay'));
 b.title=name;b.setAttribute('aria-label',name);b.append(still,make('span',i===7?'Dynamic drone':name));$('reel').append(b)
});
$('trailer').onclick=()=>chooseDemo(-1);
function stepDemo(d){chooseDemo(selectedDemo<0?(d>0?0:presets.length-1):(selectedDemo+d+presets.length)%presets.length)}
$('earlier').onclick=()=>stepDemo(-1);$('later').onclick=()=>stepDemo(1);
motion.swipe(screenBox,d=>{if(selectedDemo>=0)stepDemo(d)});
if(!trailerFile)$("trailer").hidden=true;
chooseDemo(Math.max(0,presets.findIndex((_,i)=>clipFor(files[angles[i]]))));
const entries=files.map((name,i)=>({i,name:name.replace(/-/g,' '),text:''}));
angles.forEach((id,n)=>{entries[id].name=presets[n][0];entries[id].text=presets[n][5]+'. '+presets[n][1]+' ft back, '+presets[n][2]+' ft up, '+presets[n][3]+'° lens.'});
[31,32,30,24,29,25,26,27,28].forEach((id,i)=>Object.assign(entries[id],{name:shots[i].title,text:shots[i].text}));
entries[31].name='Chopper altitude';entries[32].name='Bridge clearance';entries[24].name='Burnout cam';
[1,0,3,4,7,6,10,11,13,14,12].forEach((n,i)=>{entries[12+i].name=guides[n].title;entries[12+i].text=guides[n].text});
entries[3].text='Jet skis use Rider close. Hold the right stick click to look behind even as the hull drifts.';
entries[23]={name:'Garages',text:'Want to keep your camera while you customize? Turn off More → Camera extras → Off in garages and shops.'};
entries[6]={name:'Lock your angle',text:'Press Home or Share to keep the same preset when you change rides. Pick a different one under Presets → Forced preset.'};
entries[9]={name:'Side offset',text:'For an off-center view, open Camera → Side and shift up to 7 ft left or right in half-foot steps.'};
entries[16].name='Road line';entries[17].name='Mission turns';
const cats={'Highlights':[27,31,0,25,26,17],'Camera library':angles,'On the road':[6,9,12,13,14,15,30,32,31,19],'Navigation':[29,16,17,25,3],'Effects':[26,24,27,18,19],'Game handoffs':[28,23,20,21,22],'All scenes':files.map((f,i)=>i)};
let list=[],page=0,current=0;
function gallery(cat,p=0){
 tiles.forEach(stop=>stop());tiles=[];list=cats[cat];page=p;$('tiles').replaceChildren();
 [...$('cats').children].forEach(b=>b.classList.toggle('active',b.textContent===cat));
 list.slice(p,p+6).forEach((id,j)=>{
 const b=btn('',()=>openView(p+j)),d=make('div');b.className='tile';
 const tag=make('small');d.append(tag,make('h3',entries[id].name));
 b.append(d);$('tiles').append(b);
 tiles.push(feature(b,id,'tile',label=>tag.textContent=pad(p+j+1)+' / '+label));
 motion.reveal(b,j)
 });
 const nav=$('paging');nav.replaceChildren();if(list.length>6){
 const move=d=>{gallery(cat,d);$('cats').scrollIntoView({block:'start'})};
 const l=btn('← Previous',()=>move(p-6)),r=btn('Next →',()=>move(p+6));l.disabled=!p;r.disabled=p+6>=list.length;
 nav.append(l,make('small',(p+1)+' – '+Math.min(list.length,p+6)+' / '+list.length),r)}
}
Object.keys(cats).forEach(c=>$('cats').append(btn(c,()=>gallery(c))));gallery('Highlights');
const viewer=$('viewer');
function openView(j,d=1){
 current=(j+list.length)%list.length;let id=list[current],s=entries[id];
 const opening=!viewer.open;
 if(opening){
  viewer.showModal();document.documentElement.classList.add('viewing');
  $('collection').textContent=document.querySelector('#cats .active').textContent;
  motion.animate(viewer,[{opacity:0,transform:'scale(.96) translateY(16px)'},{opacity:1,transform:'none'}],360);
  $('strip').replaceChildren();
  list.forEach((n,i)=>{
   const b=btn('',()=>openView(i,i<current?-1:1));b.title=entries[n].name;b.setAttribute('aria-label',b.title);
   b.append(art(n,'thumb'));$('strip').append(b)
  })
 }
 clearView();$('frame').replaceChildren();
 clearView=feature($('frame'),id,'viewer',label=>$('idx').textContent=pad(current+1)+' / '+pad(list.length)+' · '+label);
 motion.pan($('frame').firstElementChild,d);
 $('cap').textContent=s.name;$('desc').textContent=s.text;
 motion.animate(viewer.querySelector('.notes'),[{transform:'translateY(7px)',opacity:.25},{transform:'none',opacity:1}],320);
 const strip=$('strip'),selected=strip.children[current];
 [...strip.children].forEach((b,i)=>{b.classList.toggle('active',current===i);b.setAttribute('aria-pressed',current===i)});
 strip.scrollTo({left:selected.offsetLeft+(selected.offsetWidth-strip.clientWidth)/2,behavior:opening||motion.reduce.matches?'auto':'smooth'})
}
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
$('prev').onclick=()=>openView(current-1,-1);$('next').onclick=()=>openView(current+1);
$('dismiss').onclick=()=>viewer.close();viewer.onclose=()=>{clearView();document.documentElement.classList.remove('viewing');$('frame').replaceChildren()};
viewer.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()};
motion.swipe($('frame'),d=>openView(current+d,d));
$('reel').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();
 if(e.key==='Home'||e.key==='End')chooseDemo(e.key==='Home'?0:presets.length-1);
 else stepDemo(e.key==='ArrowRight'?1:-1);
 $('reel').children[selectedDemo].focus({preventScroll:true})
};
let group='All',limit=8;
const smallScreen=matchMedia('(max-width:760px)');
smallScreen.addListener(()=>reference(group));
function reference(c='All'){
 $('results').replaceChildren();[...$('groups').children].forEach(b=>b.classList.toggle('active',b.textContent===c));
 if(c!==group)limit=8;
 group=c;
 const rows=optionsData.filter(o=>(c==='All'||o.category===c)&&[o.name,o.label,o.range,o.help].join(' ').toLowerCase().includes($('search').value.trim().toLowerCase()));
 const count=smallScreen.matches?Math.min(rows.length,limit):rows.length;
 $('matchCount').textContent=count+' of '+rows.length+' settings';
 for(const o of rows.slice(0,count)){
  const e=make('article'),pair=make('div','','values');
  for(const [key,value] of [['Default',o.label],['Options',o.range]]){
   const cell=make('div');cell.append(make('small',key),make('span',value));pair.append(cell)
  }
  e.append(make('strong',o.name),pair,make('p',o.help));$('results').append(e)
 }
 if(count<rows.length){
  const more=btn('Show '+Math.min(8,rows.length-count)+' more ↓',()=>{limit+=8;reference(group);const next=$('results').children[count];next.tabIndex=-1;next.focus({preventScroll:true})});
  $('results').append(more)
 }
 if(!$('results').children.length)$('results').textContent='No matching settings.';$('results').scrollTop=0
}
for(const c of ['All',...new Set(optionsData.map(o=>o.category))])$('groups').append(btn(c,()=>reference(c)));
$('search').oninput=()=>{limit=8;reference(group)};reference();

for(const table of document.querySelectorAll('table')){
 const labels=Array.from(table.tHead.rows[0].cells,h=>h.textContent);
 for(const row of table.tBodies[0].rows)Array.from(row.cells).forEach((td,i)=>td.dataset.field=labels[i]);
}
