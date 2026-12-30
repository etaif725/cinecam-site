// One catalog for the camera guide, gallery and player guide. No player exists until a click.
const gameplay=(()=>{
 const clips=[
  {camera:'street-chase',name:'Street chase',file:'street_chase_demo.mp4'},
  {camera:'wetlands-rider-far',name:'Rider far',file:'rider-far-demo.mp4'},
  {camera:'rider-close',name:'Rider close · Bike',file:'rider-close-demo.mp4'},
  {camera:'rider-close',art:'speedboat-keys',name:'Rider close · Boat',file:'boat-view-demo.mp4'},
  {camera:'chopper-chase',name:'Chopper chase',file:'chopper-view-demo.mp4'},
  {camera:'dynamic-drone',name:'Dynamic drone · Car',file:'drone-dynamic-car-demo.mp4'},
  {camera:'dynamic-drone',art:'wetlands-rider-far',name:'Dynamic drone · Bike',file:'drone-dynamic-motorcycle-demo.mp4'}
 ];
 function open(clip){
  const dialog=document.createElement('dialog');
  dialog.id='gameplay';
  dialog.setAttribute('aria-labelledby','gameplayTitle');
  dialog.innerHTML=`
   <div class="clipHeader">
    <strong id="gameplayTitle">Gameplay</strong>
    <select aria-label="Choose gameplay clip"></select>
    <button type="button" aria-label="Close gameplay" autofocus>×</button>
   </div>
   <div class="clipBody"></div>
   <div class="clipFooter"><span role="status">Footage from earlier builds.</span>
    <a target="_blank" rel="noopener">Open video ↗</a>
   </div>`;
  const select=dialog.querySelector('select'),body=dialog.querySelector('.clipBody');
  for(const item of clips)select.add(new Option(item.name));
  function show(item){
   select.selectedIndex=clips.indexOf(item);
   const status=dialog.querySelector('[role=status]');
   status.textContent='Loading gameplay…';
   const url='media/'+item.file;
   dialog.querySelector('a').href=url;
   const frame=document.createElement('iframe');
   frame.title=item.name+' gameplay';
   frame.allow='autoplay; fullscreen; picture-in-picture';
   frame.allowFullscreen=true;
   frame.onload=()=>{
    const doc=frame.contentDocument;
    const video=doc?.querySelector('video');
    if(!video)return;
    doc.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&!doc.fullscreenElement){e.preventDefault();dialog.close()}
    });
    video.onloadeddata=()=>status.textContent='Footage from earlier builds.';
    video.onerror=()=>status.textContent='Couldn’t play this clip. Try opening the video directly.';
    video.src=new URL(url,document.baseURI).href;
    video.play().catch(()=>{
     if(!video.error&&frame.isConnected)status.textContent='Press play to start the clip.'
    })
   };
   frame.srcdoc=`<!doctype html><html lang="en"><meta charset="utf-8">
    <style>body{margin:0;background:black}video{display:block;width:100vw;height:100vh}</style>
    <video controls playsinline></video></html>`;
   body.replaceChildren(frame)
  }
  select.onchange=()=>show(clips[select.selectedIndex]);
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{
   if(e.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  show(clip)
 }
 function bind(button,clip){
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>open(clip)
 }
 const grid=document.getElementById('clipGrid');
 if(grid)for(const clip of clips){
  const button=document.createElement('button'),preview=document.createElement('span'),image=new Image();
  preview.className='clipPreview';
  image.alt='';
  image.loading='lazy';
  image.src=`media/v3/${clip.art||clip.camera}-sm.webp`;
  const label=document.createElement('span');
  label.textContent=clip.name;
  preview.append(image);
  button.append(preview,label);
  button.setAttribute('aria-label','Watch '+clip.name);
  bind(button,clip);
  grid.append(button)
 }
 return {
  attach(button,key,includeAll=false){
   const match=clips.find(item=>item.camera===key||item.art===key);
   button.hidden=!match&&!includeAll;
   button.setAttribute('aria-label',match?'Watch gameplay: '+match.name:'Watch gameplay');
   bind(button,match||clips[0])
  }
 }
})();
(()=>{
 const host=document.getElementById('demoPlayer');
 if(!host)return;
 const play=host.querySelector('.demoPlay');
 if(!play)return;
 play.onclick=()=>{
  const frame=document.createElement('iframe');
  frame.src='https://www.youtube-nocookie.com/embed/yaQeRsFe6uY?autoplay=1&rel=0';
  frame.title='GTA 6 Looks Like a Movie Now | CineCam V3 IS OUT NOW!';
  frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  host.replaceChildren(frame);
  host.classList.add('isPlaying')
 }
})();
