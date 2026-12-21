(()=>{
 const ctx=$('drive').getContext('2d');
 const keys=['Distance','Height','Pitch','FOV'],fleet={car:'Sports',bike:'Motorcycle',scooter:'Electric scooter',boat:'Boat'};
 let values=[],target=[],phase=0,playing=!motion.reduce.matches,visible=false,last=0,raf=0,ride='car';
 window.syncView=()=>{
  ride=({Motorcycle:'bike','Off-road motorcycle':'bike','Electric scooter':'scooter',Boat:'boat'})[info('Body')]||'car';
  document.querySelectorAll('[data-ride]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ride===ride));
  target=state['Camera enabled']?keys.map(k=>state[k]):[17,8,-6,65];
  if(!values.length||motion.reduce.matches)values=target.slice();
  request()
 };
 function select(r,i){
  state.vehicle=fleet[r];state['Pin this vehicle']='Auto';state['Camera enabled']=true;
  applyPreset(i);go('Camera')
 }
 document.querySelectorAll('[data-ride]').forEach(b=>b.onclick=()=>select(b.dataset.ride,({car:0,bike:4,scooter:5,boat:3})[b.dataset.ride]));
 $('apply').onclick=()=>select(({3:'boat',4:'bike',5:'scooter'})[selectedDemo]||'car',selectedDemo);
 const rad=Math.PI/180;
 function render(){
  const [d,h,p,f]=values,angle=Math.min(1.46,Math.atan2(h-2,d+5)+Math.min(-(p+6),f*.28)*rad),lens=315/Math.tan(f*rad/2);
  const sn=Math.sin(angle),cs=Math.cos(angle),horizon=315-lens*sn/cs;
  const bgWidth=Math.max(1250,lens*1.85,(horizon+20)*4.65);
  const haze=Math.max(0,Math.min(1,(angle-.24)/.45));
  const drift=Math.sin(phase/240)*9;
  const sea=ride==='boat',sky=sea?images.bay:images.boulevard;
  const progress=phase/250%1;
  for(const t of [progress,(progress+.5)%1]){
   const w=bgWidth*(1+t*.23);
   ctx.globalAlpha=t===progress?1:Math.cos(progress*Math.PI)**2;
   ctx.drawImage(sky,560-w*.502+drift,horizon-w*(sea?.28:.221),w,w*.563)
  }
  ctx.globalAlpha=1;
  // Ray intersection with a continuous ground plane, including behind the camera at steep pitch.
  const T=sea?images.water:images.asphalt,offset=phase/42;
  for(let row=Math.max(0,Math.floor(horizon));row<630;row+=2){
   const slope=(row+1-315)/lens,q=sn+slope*cs;
   if(q<=0)continue;
   const depth=h/q,world=depth*(cs-slope*sn),px=lens/depth;
   const fade=Math.min(1,Math.max(0,(row-horizon-12)/120));
   if(!fade)continue;
   const span=Math.max(3,px*19),width=Math.min(560,span);
   ctx.globalAlpha=fade;
   const ty=Math.abs((world/42+offset)%2),sy=(1-Math.abs(1-ty))*(T.height-8);
   const sample=T.width*width/span;
   if(sea){ctx.drawImage(T,(T.width-sample)/2,sy,sample,6,0,row,1120,2);continue}
   if(width<560){
    ctx.globalAlpha=fade*haze;
    ctx.drawImage(T,0,sy,T.width,7,0,row,1120,2);
    ctx.globalAlpha=fade;
   }
   ctx.drawImage(T,(T.width-sample)/2,sy,sample,6,560-width,row,width*2,2);
   for(const sign of [-1,1]){
    ctx.fillStyle=sign<0?'#ffc456bd':'#fff2d6bf';
    if(sign<0||((world+phase)%23+23)%23<10)ctx.fillRect(560+sign*6*px,row,Math.max(.65,.16*px),2);
    if(sign<0)ctx.fillRect(560-6.35*px,row,.13*px,2);
    if(span<560){
     ctx.fillStyle='#110b20a8';ctx.fillRect(560+sign*span,row,sign*560,2);
     ctx.fillStyle='#ffcda488';ctx.fillRect(560+sign*span,row,sign*.28*px,2)
    }
   }
  }
  ctx.globalAlpha=1;
  function glow(x,y,w,h,color){
   ctx.save();ctx.translate(x,y);ctx.scale(w,h);const l=ctx.createRadialGradient(0,0,0,0,0,1);
   l.addColorStop(0,color);l.addColorStop(1,'transparent');ctx.fillStyle=l;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  for(let j=8;j>=-2;j--)for(const sign of [-1,1]){
   const lamp=j%2===0,z=j*32-phase%64+d,depth=z*cs+h*sn;
   if(depth<=1)continue;
   const scale=lens/depth,x=560+sign*(sea?16:lamp?21:26)*scale,y=315+lens*(h*cs-z*sn)/depth;
   const ht=scale*(sea?6:lamp?18:28),w=ht*.667;
   if(x+w<0||x-w>1120||y<0||y-ht>630)continue;
   ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(145-z)/70))*(1-haze*.8);
   ctx.translate(x,y);ctx.scale(sign,1);ctx.drawImage(sea?images.buoy:lamp?images.lamp:images.palm,-w*(lamp?.66:.48),-ht,w,ht);ctx.restore()
  }
  const elevation=Math.atan2(h-2,d+4),idx=elevation<.34?0:elevation<.90?1:2;
  const im=images[ride==='car'?['coupe','car-high','overhead'][idx]:ride+'-'+['chase','high','top'][idx]];
  const cw=Math.min(440*im.width/im.height,580,({boat:9,car:7,bike:4,scooter:4})[ride]*lens/Math.hypot(d+2,h-1));
  const ch=cw*im.height/im.width,cy=Math.min(610,Math.max(ch+12,390+ch*.51+(p+6)*5-65*elevation));
  const tag=state['Camera enabled']?['CHASE','RAISED','OVERHEAD'][idx]:'CAMERA OFF';
  if($('take').textContent!==tag)$('take').textContent=tag;
  if(sea){
   for(let i=0;i<130;i++){
    const t=(phase/39+i*.618)%1;
    glow(560+(i%2?1:-1)*cw*(.29+t*.42+Math.sin(i*389)*.08),cy-ch*.12+t*260,cw*.17,8+t*11,'#e6fbff99')
   }
  }else{
   glow(560,cy-ch*.10,cw*.8,ch*.35,'#03000b');
   for(const sign of [-1,1])glow(560+sign*cw*.32,cy+cw*.06,cw*.23,cw*.24,'#ff153c99')
   if(state['Camera enabled']&&state['Road line']){
    ctx.globalAlpha=state['Road opacity']/100;ctx.fillStyle='#'+state.Waypoint;
    for(let j=0;j<14;j++){
     const z=d+14+j*5-phase%5,q=z*cs+h*sn,y=315+lens*(h*cs-z*sn)/q,w=lens/q;
     ctx.fillRect(560-w,y,2*w,Math.max(1,3*w*h/q))
    }ctx.globalAlpha=1
   }
  }
  if(state['Turn arrows']&&state['Camera enabled']){
   ctx.font='bold 46px sans-serif';ctx.fillStyle='#'+state.Waypoint;ctx.globalAlpha=state.Brightness/100;
   ctx.fillText('»'.repeat(state.Arrows),730,185);ctx.globalAlpha=1
  }
  ctx.drawImage(im,560-cw/2,cy-ch,cw,ch);
  const shade=ctx.createRadialGradient(560,295,260,560,295,660);
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'#0b031180');ctx.fillStyle=shade;ctx.fillRect(0,0,1120,630);

 }
 function request(){if(ready&&visible&&!raf)raf=requestAnimationFrame(tick)}
 function tick(t){
  raf=0;if(!visible)return;
  if(t-last<31){request();return}
  const elapsed=Math.min(55,t-last);last=t;
  if(playing)phase+=elapsed*.047;
  values=values.map((v,i)=>Math.abs(target[i]-v)<.01?target[i]:v+(target[i]-v)*(1-Math.exp(-elapsed*state["Follow speed"]/240)));
  render();if(playing||values.some((v,i)=>v!==target[i]))request()
 }
 function toggle(on){playing=on;$('runRoad').textContent=on?'Pause':'Drive';request()}
 $('runRoad').onclick=()=>toggle(!playing);motion.reduce.addListener(()=>toggle(!motion.reduce.matches));
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe($('live'));
 const images={};let ready=false;
 const names=['boulevard','asphalt','overhead','coupe','lamp','palm','car-high','bay','water','buoy',...['bike','boat','scooter'].flatMap(r=>['chase','high','top'].map(a=>r+'-'+a))];
 const loader=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return;
  loader.disconnect();
  Promise.all(names.map(n=>new Promise((resolve,reject)=>{
   const im=new Image();im.onerror=reject;im.onload=()=>{
    const c=images[n]=document.createElement('canvas'),scale=Math.min(1,(['boulevard','bay'].includes(n)?1600:800)/Math.max(im.width,im.height));
    c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);resolve()
   };im.src='layers/'+n+'.png'
  }))).then(()=>{ready=true;request()}).catch(()=>{ $('rigHint').hidden=false;$('rigHint').textContent='Check the layers folder next to index.html.'})
 },{rootMargin:'900px'});
 loader.observe($('live'));syncView();toggle(playing)
})();
