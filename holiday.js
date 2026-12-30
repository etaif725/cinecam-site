const seasons=['Christmas','New Year','CineCam'];
const holidayDates=['2026-12-01','2026-12-27','2027-01-01','2027-01-03'].map(day=>Date.parse(day+'T00:00:00-05:00'));
function seasonDefault(now=Date.now()){
 const [start,switchDay,midnight,end]=holidayDates;
 return now<start||now>=end?'CineCam':now<switchDay?'Christmas':'New Year'
}
function releaseCountdown(now,releaseAt){
 const s=Math.ceil((releaseAt-now)/1000);
 if(s<=0)return '';
 const pad=n=>String(n).padStart(2,'0');
 return `${Math.floor(s/86400)}d ${pad(Math.floor(s/3600)%24)}h ${pad(Math.floor(s/60)%60)}m ${pad(s%60)}s`
}
function watchSeason(change){
 let prior=seasonDefault();
 const timers=document.querySelectorAll('.releaseTimer [role="timer"]');
 const releaseAt=Date.parse(document.querySelector('.releaseTimer time')?.dateTime);
 const greeting=document.getElementById('clock');
 function update(){
  const now=Date.now(),theme=seasonDefault(now);
  if(prior!==theme){prior=theme;change(theme)}
  if(timers.length&&Number.isFinite(releaseAt)){
   const remaining=releaseCountdown(now,releaseAt);
   for(const timer of timers){
    if(timer.textContent!==remaining)timer.textContent=remaining;
    timer.parentElement.hidden=!remaining
   }
  }
  const message=now>=holidayDates[2]&&now<holidayDates[3]?'Happy New Year · 2027':'';
  if(greeting&&greeting.textContent!==message)greeting.textContent=message
 }
 update();setInterval(update,1000);document.addEventListener('visibilitychange',update)
}
const themeKey='cinecam-season-v3';
function saveTheme(name){
 try{localStorage.setItem(themeKey,JSON.stringify({name,period:seasonDefault()}))}catch{}
 for(const a of document.querySelectorAll('a[href^="changelog.html"],a[href^="index.html"],a[href^="report.html"],a[href^="features.html"],a[href^="guide.html"]')){
  if(location.protocol==='file:')a.href=a.pathname.split('/').pop()+'?theme='+seasons.indexOf(name)+'&period='+seasons.indexOf(seasonDefault())+a.hash;
 }
}
function activeSeason(fromLink=false){
 const period=seasonDefault(),params=new URLSearchParams(location.search);
 if(fromLink&&location.protocol==='file:'&&params.get('period')===String(seasons.indexOf(period))&&seasons[params.get('theme')])return seasons[params.get('theme')];
 try{const s=JSON.parse(localStorage.getItem(themeKey));if(s?.period===period&&seasons.includes(s.name))return s.name}catch{}
 return period
}
function themeLogo(name){return 'media/'+({'Christmas':'xlogo','New Year':'ny-logo','CineCam':'logo'})[name]+'.png'}
function followTheme(fn){
 window.addEventListener('storage',e=>{if(e.key===themeKey)fn(activeSeason())});
 window.addEventListener('pageshow',e=>{if(e.persisted)fn(activeSeason())})
}
function snowfall(){
 const host=document.createElement('div');host.id='snow';host.setAttribute('aria-hidden','true');document.body.append(host);
 const edges=[0,1].map(()=>{
  const edge=document.createElement('div');host.append(edge);
  const layer=document.createElement('div');edge.append(layer);
  for(let i=0;i<14;i++){
   const particle=document.createElement('i');
   particle.textContent=['❄','✦','●'][i]||'';
   particle.style.cssText='left:'+(6+Math.random()*88)+'%;animation-duration:'+(9+Math.random()*11)+'s;animation-delay:-'+Math.random()*20+'s;opacity:'+(.35+Math.random()*.52);
   layer.append(particle)
  }return layer
 });
 let last=0;
 window.addEventListener('pointermove',e=>{
  if(document.body.classList.contains('classic')||document.body.classList.contains('motionPaused')||motion.reduce.matches||e.timeStamp-last<50)return;
  last=e.timeStamp;
  edges.forEach((el,i)=>el.style.transform='translate3d('+((e.clientX/innerWidth-.5)*(i?38:30))+'px,'+(e.clientY/innerHeight-.5)*22+'px,0)')
 },{passive:true})
}
