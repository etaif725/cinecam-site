(()=>{
 const links=$('links'),burger=$('burger'),header=burger.parentNode;
 function expand(on){
  links.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.textContent=on?'×':'☰';
  if(on)motion.animate(links,[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],250)
 }
 burger.onclick=()=>expand(!links.classList.contains('open'));
 document.addEventListener('click',e=>{if(e.target!==burger)expand(false)});
 document.addEventListener('focusin',e=>{if(!header.contains(e.target))expand(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){expand(false);burger.focus()}});
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
 const anchors=[...links.querySelectorAll('a[href^="#"]')]
  .map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([,section])=>section);
 const targets=[...document.querySelectorAll('.copy,h2,#shots .spec,#install,footer')];
 let queued=false;
 function update(){
  queued=false;
  header.classList.toggle("compact",scrollY>64);
  const H=innerHeight,reduce=motion.reduce.matches;
  const visible=anchors.find(([,s])=>{const r=s.getBoundingClientRect();return r.top<=H*.38&&r.bottom>H*.38});
  for(const pair of anchors){if(pair===visible)pair[0].setAttribute('aria-current','location');else pair[0].removeAttribute('aria-current')}
  if(smallScreen.matches||reduce)return;
  const measurements=targets.concat([...$('tiles').children]).map(el=>[el,el.getBoundingClientRect()]);
  for(const [el,r] of measurements){
   const enter=smooth(clamp((H-r.top)/(H*.23))),exit=smooth(clamp((r.bottom-60)/(H*.18)));
   const pct=Math.min(enter,exit);
   el.style.opacity=String(.06+.94*pct);
   el.style.transform="translateY("+Math.round((exit-enter)*(el.matches("h2")?46:24))+"px)";

   if(el.matches('.tile'))el.style.scale=String(.965+.035*pct);
  }
  $('sky').style.transform='translateY('+Math.min(scrollY,1200)*.13+'px)';
 }
 function resetMotion(){
  for(const el of [...targets,...$('tiles').children,$('sky')]){
   el.style.opacity='';el.style.transform='';el.style.scale=''
  }
  schedule()
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 for(const key of ['scroll','resize','load'])window.addEventListener(key,schedule,{passive:true});
 new ResizeObserver(schedule).observe(document.body);
 new MutationObserver(schedule).observe($('tiles'),{childList:true});
 smallScreen.addListener(resetMotion);motion.reduce.addListener(resetMotion);schedule();
})();
