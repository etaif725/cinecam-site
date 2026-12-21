if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren=function(...nodes){this.textContent="";this.append(...nodes)};
// Local Web Animations API helpers. No CDN or network dependency.
const motion=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 function animate(el,frames,duration=480,delay=0){
  if(reduce.matches||!el.animate)return;
  return el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.76,.27,1)'})
 }
 function reveal(e,i=0){animate(e,[{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],630,i*60)}
 function pan(e,d=1){animate(e,[{transform:'translateX('+d*6+'%) scale(1.09)',opacity:.3},{transform:'translateX(0) scale(1)',opacity:1}],530)}
 function swipe(el,change){
 let start;
 el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
 el.addEventListener('touchend',e=>{let t=e.changedTouches[0];if(start&&Math.abs(t.clientX-start.clientX)>Math.max(45,Math.abs(t.clientY-start.clientY)))change(t.clientX<start.clientX?1:-1);start=null})
 }
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){reveal(x.target);io.unobserve(x.target)}}));document.querySelectorAll('details').forEach(x=>io.observe(x))}
 document.querySelectorAll('.copy>*').forEach(reveal);
 return {reveal,pan,animate,swipe,reduce}
})();
