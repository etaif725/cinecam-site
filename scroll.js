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
 new MutationObserver(()=>{if(selectedDemo===-1&&!trailerFile)chooseDemo(-1)}).observe(document.body,{attributes:true,attributeFilter:["class"]});
 document.querySelectorAll('.release').forEach(a=>a.href=releaseURL||a.href);
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
 const anchors=[...links.children].map(a=>[a,document.querySelector(a.hash)]);
 const targets=[...document.querySelectorAll('.copy,h2,#screenBox,#shots .spec,#install,footer')];
 let queued=false;
 function update(){
  queued=false;
  header.classList.toggle("compact",scrollY>64);
  const H=innerHeight,reduce=motion.reduce.matches;
  const visible=anchors.find(([,s])=>{const r=s.getBoundingClientRect();return r.top<=H*.38&&r.bottom>H*.38});
  for(const pair of anchors){if(pair===visible)pair[0].setAttribute('aria-current','location');else pair[0].removeAttribute('aria-current')}
  const measurements=targets.concat([...$('tiles').children]).map(el=>[el,el.getBoundingClientRect()]);
  for(const [el,r] of measurements){
   const enter=smooth(clamp((H-r.top)/(H*.23))),exit=smooth(clamp((r.bottom-60)/(H*.18)));
   const pct=reduce?1:Math.min(enter,exit);
   el.style.opacity=String(.06+.94*pct);
   el.style.transform=reduce?"none":"translateY("+Math.round((exit-enter)*(el.matches("h2")?46:24))+"px)";

   if(el.matches('.tile,#screenBox'))el.style.scale=String(.965+.035*pct);
  }
  $('sky').style.transform=reduce?'none':'translateY('+Math.min(scrollY,1200)*.13+'px)';
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 for(const key of ['scroll','resize','load'])window.addEventListener(key,schedule,{passive:true});
 new ResizeObserver(schedule).observe(document.body);
 new MutationObserver(schedule).observe($('tiles'),{childList:true});
 motion.reduce.addListener(schedule);schedule();
 new IntersectionObserver(rows=>{if(!rows[0].isIntersecting)screenBox.querySelector('video')?.pause()}).observe(screenBox);
})();
