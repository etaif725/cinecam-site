const $=id=>document.getElementById(id), make=(tag,txt='',cls='')=>{const node=document.createElement(tag);node.textContent=txt;node.className=cls;return node},
btn=(label,fn)=>{let b=make('button',label);b.onclick=fn;return b},pad=n=>String(n).padStart(2,'0');
const posterSrc=(i,small=false)=>`media/v3/${files[i]}${small?'-sm':''}.webp`;
function art(i,mode=''){
 const e=new Image();e.className='art';e.alt=files[i].replace(/-/g,' ');
 const small=mode==='thumb'||mode==='tile';
 if(small)e.loading='lazy';
 e.src=posterSrc(i,small);
 return e
}
let heroIndex=0,heroTimer,heroRequest=0,heroVisible=true,paused=false;
const reelOrder=['studio-keyart','neon-drift','junction-indicator','dynamic-drone','speedboat-keys','cutaway','picture-night-drive','ember-drift','chopper-chase','arrival-hazards'];
const entries=[...presets.map(([name,d,h,f,x,description])=>({name,text:`${description} ${d} ft back, ${h} ft up, ${f}° lens.`})),...scenes.map(([,name,text])=>({name,text}))];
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
 const request=++heroRequest;
 heroIndex=(heroIndex+d+reelOrder.length)%reelOrder.length;
 const id=files.indexOf(reelOrder[heroIndex]),next=new Image(),sky=$('sky');
 clearTimeout(heroTimer);
 next.className='art';next.alt='';
 next.onload=()=>{
  if(request!==heroRequest)return;
  const old=sky.lastElementChild;
  if(old)sky.replaceChildren(old);
  sky.append(next);
  const label=entries[id].name;
  $('scene').textContent=pad(heroIndex+1)+' / '+label;
  if(old&&!motion.reduce.matches&&!paused){
   const fade=motion.animate(next,[{opacity:0},{opacity:1}],950);
   if(fade)fade.onfinish=()=>old.remove();else old.remove();
   motion.animate($('scene'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],520)
  }else old?.remove();
  scheduleHero()
 };
 next.onerror=()=>{if(request===heroRequest)scheduleHero()};
 next.src=posterSrc(id)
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
 $('season').textContent=({'New Year':'✦ 2027','CineCam':'✦ Classic','Christmas':'❄ Christmas'})[name];
 $('season').title='Switch to '+seasons[(seasons.indexOf(name)+1)%3].replace('CineCam','Classic');
 $('season').setAttribute('aria-label',$('season').title+' theme');
 heroIndex=0;hero(0)
}
const tourPanels=[...document.querySelectorAll('.tourOptions details')];
for(const panel of tourPanels){
 panel.addEventListener('toggle',()=>{
  if(!panel.open)return;
  for(const sibling of tourPanels)if(panel!==sibling)sibling.open=false;
  const image=$('tourArt');
  image.alt=panel.querySelector('summary').textContent+' concept art';
  image.src=`media/v3/poster-${panel.dataset.art}.webp`;
  if(image.complete)motion.reveal(image);
  else image.onload=()=>motion.reveal(image)
 })
}
let selectedDemo=0;
const screenBox=$('screenBox'),shotCopy=$('shotCopy');
function chooseDemo(i){
 shotCopy.children[selectedDemo].setAttribute('aria-hidden','true');
 selectedDemo=i;
 const copy=shotCopy.children[i];
 copy.removeAttribute('aria-hidden');
 const reel=$("reel"),item=reel.children[i];
 if(reel.scrollWidth>reel.clientWidth)reel.scrollLeft=item.offsetLeft-(reel.clientWidth-item.offsetWidth)/2;
 const [,d,h,f,x]=presets[i];
 $('type').textContent=pad(i+1)+' / '+pad(presets.length)+'   ·   '+['Chase','Elevated','Chase','Rider','Rider','Rider','Aerial','Aerial','Aerial','Vanilla','Vanilla','Vanilla'][i];
 const stats=$('numbers');stats.replaceChildren();
 for(const [label,val] of [['Distance',d+' ft'],['Height',h+' ft'],['FOV',f+'°'],['Effects',x+'×']]){
  const cell=make('div');cell.append(make('small',label),make('strong',val));stats.append(cell)
 }
 [...$('reel').children].forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});
 gameplay.attach($('watchGameplay'),files[angles[i]],true);
 screenBox.replaceChildren(art(angles[i]));
 motion.reveal(copy.firstElementChild);
 motion.animate(screenBox.firstElementChild,[{opacity:.5},{opacity:1}],250)
}
presets.forEach(([name,,,,,description],i)=>{
 const copy=make('div');
 copy.setAttribute('aria-hidden','true');
 copy.append(make('h3',name),make('p',description));
 shotCopy.append(copy);
 const b=btn('',()=>chooseDemo(i)),img=art(angles[i],'thumb');img.alt='';
 const still=make('div','','still');still.append(img);
 b.title=name;b.setAttribute('aria-label',name);b.append(still,make('span',i===7?'Dynamic drone':name));$('reel').append(b)
});
function stepDemo(d){chooseDemo((selectedDemo+d+presets.length)%presets.length)}
$('earlier').onclick=()=>stepDemo(-1);$('later').onclick=()=>stepDemo(1);
motion.swipe(screenBox,stepDemo);
chooseDemo(files.indexOf('vanilla-close'));
const cats={
 Highlights:['neon-drift','junction-indicator','cutaway','reverse-into-gap','picture-night-drive','aviation'].map(key=>files.indexOf(key)),
 'Camera library':angles,
 ...Object.fromEntries(Object.entries(sceneGroups).map(([name,group])=>[name,group.map(([key])=>files.indexOf(key))])),
 'All scenes':files.map((_,i)=>i)
};
function mobileFilter(id,label,choose){
 const bar=$(id),wrapper=make('div','','mobileFilter'),select=make('select');
 select.setAttribute('aria-label',label);
 for(const button of bar.children)select.add(new Option(button.textContent));
 select.onchange=()=>choose(select.value);
 wrapper.append(make('span',label),select);
 bar.before(wrapper);
 return select
}
let list=[],page=0,current=0;
function gallery(cat,p=0){
 list=cats[cat];page=p;$('tiles').replaceChildren();
 collectionFilter.value=cat;
 [...$('cats').children].forEach(b=>{b.classList.toggle('active',b.textContent===cat);b.setAttribute('aria-pressed',String(b.textContent===cat))});
 list.slice(p,p+6).forEach((id,j)=>{
 const b=btn('',()=>openView(p+j)),d=make('div');b.className='tile';
 d.append(make('small',pad(p+j+1)+' / Concept art'),make('h3',entries[id].name));
 b.append(art(id,'tile'),d);$('tiles').append(b);
 motion.reveal(b,j)
 });
 const nav=$('paging');nav.replaceChildren();if(list.length>6){
 const move=d=>{gallery(cat,d);(smallScreen.matches?collectionFilter:$('cats')).scrollIntoView({block:'start'})};
 const l=btn('← Previous',()=>move(p-6)),r=btn('Next →',()=>move(p+6));l.disabled=!p;r.disabled=p+6>=list.length;
 nav.append(l,make('small',(p+1)+' – '+Math.min(list.length,p+6)+' / '+list.length),r)}
}
Object.keys(cats).forEach(c=>$('cats').append(btn(c,()=>gallery(c))));
const collectionFilter=mobileFilter('cats','Collection',gallery);
gallery('Highlights');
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
 $('frame').replaceChildren(art(id));
 $('idx').textContent=pad(current+1)+' / '+pad(list.length)+' · Concept art';
 gameplay.attach($('watchScene'),files[id]);
 motion.pan($('frame').firstElementChild,d);
 $('cap').textContent=s.name;$('desc').textContent=s.text;
 motion.animate(viewer.querySelector('.notes'),[{transform:'translateY(7px)',opacity:.25},{transform:'none',opacity:1}],320);
 const strip=$('strip'),selected=strip.children[current];
 [...strip.children].forEach((b,i)=>{b.classList.toggle('active',current===i);b.setAttribute('aria-pressed',current===i)});
 strip.scrollTo({left:selected.offsetLeft+(selected.offsetWidth-strip.clientWidth)/2,behavior:opening||motion.reduce.matches?'auto':'smooth'})
}
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
$('prev').onclick=()=>openView(current-1,-1);$('next').onclick=()=>openView(current+1);
$('dismiss').onclick=()=>viewer.close();viewer.onclose=()=>{document.documentElement.classList.remove('viewing');$('frame').replaceChildren()};
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()};
motion.swipe($('frame'),d=>openView(current+d,d));
$('reel').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();
 if(e.key==='Home'||e.key==='End')chooseDemo(e.key==='Home'?0:presets.length-1);
 else stepDemo(e.key==='ArrowRight'?1:-1);
 $('reel').children[selectedDemo].focus({preventScroll:true})
};
const settingsBatch=4;
let group='All',limit=settingsBatch;
const smallScreen=matchMedia('(max-width:760px)');
smallScreen.addListener(()=>reference(group));
function reference(c='All'){
 $('results').replaceChildren();
 settingsFilter.value=c;
 for(const b of $('groups').children){
  b.classList.toggle('active',b.textContent===c);
  b.setAttribute('aria-pressed',String(b.textContent===c))
 }
 if(c!==group)limit=settingsBatch;
 group=c;
 const query=$('search').value.trim().toLowerCase();
 const term=query==='fov'?'field of view':query;
 const rows=optionsData.filter(o=>(c==='All'||o.category===c)&&Object.values(o).join(' ').toLowerCase().includes(term));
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
  const more=btn('Show '+Math.min(settingsBatch,rows.length-count)+' more ↓',()=>{limit+=settingsBatch;reference(group);const next=$('results').children[count];next.tabIndex=-1;next.focus({preventScroll:true})});
  $('results').append(more)
 }
 if(!rows.length)$('results').append('No matching settings. ',btn('Clear filters',()=>{$('search').value='';reference();$('search').focus()}));
 $('results').scrollTop=0
}
$('search').oninput=()=>{limit=settingsBatch;reference(group)};
for(const c of ['All',...new Set(optionsData.map(o=>o.category))])$('groups').append(btn(c,()=>reference(c)));
const settingsFilter=mobileFilter('groups','Category',reference);
reference();
for(const table of document.querySelectorAll('table')){
 const labels=Array.from(table.tHead.rows[0].cells,h=>h.textContent);
 for(const row of table.tBodies[0].rows)Array.from(row.cells).forEach((td,i)=>td.dataset.field=labels[i]);
}
