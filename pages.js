// Shared navigation for the static player pages. Home also synchronizes its Studio controls.
(()=>{
 const season=document.getElementById('season');
 const links=document.getElementById('links');
 const burger=document.getElementById('burger');
 const header=document.querySelector('header');
 function theme(name){
  document.body.classList.toggle('classic',name!=='Christmas');
  document.body.classList.toggle('newyear',name==='New Year');
  document.querySelectorAll('.wordmark').forEach(img=>img.src=themeLogo(name));
  season.textContent=({'New Year':'✦ 2027',CineCam:'✦ Classic',Christmas:'❄ Christmas'})[name];
  const next=seasons[(seasons.indexOf(name)+1)%seasons.length];
  season.title='Switch to '+(next==='CineCam'?'Classic':next);
  season.setAttribute('aria-label',season.title+' theme');
  season.onclick=()=>theme(next);
  saveTheme(name)
 }
 theme(activeSeason(true));
 followTheme(theme);
 let period=seasonDefault();
 setInterval(()=>{
  if(period!==seasonDefault()){period=seasonDefault();theme(period)}
 },1000);
 function expand(open){
  links.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.textContent=open?'×':'☰'
 }
 burger.onclick=()=>expand(!links.classList.contains('open'));
 document.addEventListener('click',e=>{if(e.target!==burger)expand(false)});
 document.addEventListener('focusin',e=>{if(!header.contains(e.target))expand(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&links.classList.contains('open')){expand(false);burger.focus()}
 });
 const toc=[...document.querySelectorAll('.docPage aside a')];
 if(toc.length){
  const jump=document.createElement('select');
  jump.className='docJump';
  jump.setAttribute('aria-label','Jump to section');
  jump.add(new Option('Jump to section…',''));
  for(const link of toc)jump.add(new Option(link.textContent,link.hash));
  jump.onchange=()=>{
   if(jump.value)location.hash=jump.value;
   jump.selectedIndex=0
  };
  toc[0].parentElement.before(jump)
 }
 const headings=toc.map(link=>document.getElementById(link.hash.slice(1)));
 function scrollPage(){
  header.classList.toggle('compact',scrollY>64);
  if(!toc.length)return;
  const current=headings.findLastIndex(h=>h&&h.getBoundingClientRect().top<innerHeight*.35);
  toc.forEach((link,i)=>{
   if(i===current)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current')
  })
 }
 addEventListener('scroll',scrollPage,{passive:true});
 scrollPage()
})();
