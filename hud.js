const hud=$('hud'), palette={'Barbie Pink':'FF69B4','Light Blue':'5AC8FA','Coil Blue':'367AFF',White:'FFFFFF',Cyan:'00FFFF',Lime:'99FF00',Orange:'FF8800',Red:'FF3030',Purple:'AC55FF',Gold:'FFC744'};
const bodies='Auto|Super|Sports|Sports Classic|Muscle|Coupe|Compact|Sedan|SUV|Pickup|Van|Off-road|Buggy|Cart|Quad|Motorcycle|Off-road motorcycle|Electric scooter|Bicycle|Large|Boat|Aircraft'.split('|');
const pages={
 Camera:'Camera enabled|:Body|Pin this vehicle|Preset|Distance|Height|Side|Pitch|FOV|Follow speed|!Reset to preset|!Save preset|>More options',
 Navigation:'Turn arrows|Road line|Mission color|Waypoint color|Brightness|Arrows|Glow|Road opacity|Appear within|Fade length|Hide closer than|>Custom colors',
 Presets:'Named preset|Override preset|Forced preset|!Save as new preset|!Save to|Assign class|!Clear class assignment|!Restore factory values|!Rename|!Delete',
 More:'Overlay theme|Language|Units|>Camera extras|>Input|>Effects|>Combat|>Hotkeys|>Saved settings|>About|>Debug|!Close',
 Input:'Input mode',
 'Camera extras':'Mode|Off in garages and shops|Off during missions|Reverse flip|Camera collision|Look around|Framing only|Auto-center|Drone auto-zoom|Drone zoom in|Drone zoom out|Close family zoom|Mid family zoom|Far family zoom|!Reset burnout zooms|Drunk cam|Intensity|Sway speed',
 Effects:'Effects strength|Speed FOV|Speed rumble|Nitro effects|FOV punch|Camera kick|Rumble|Edge streaks|3D wind streaks|Drift cam|Drift freedom',
 Colors:'Mission preset|Mission red|Mission green|Mission blue|!Mission hex|Waypoint preset|Waypoint red|Waypoint green|Waypoint blue|!Waypoint hex|!Reset colors',
 Combat:'Hand off camera on aim|Hide arrows in combat|Blend duration|Return delay|Aim intent key|@Aim key',
 Hotkeys:'@Open menu|@Toggle CineCam|@Override preset key|!Reset hotkeys|:Also in VISE Menu',
 'Saved settings':'!Save settings|Load saved settings on start|!Load saved settings now|!Delete saved settings|:Saved',
 About:'?Credits',
 Debug:':Camera|:Collision|Probes see foliage|:Last key|:Motion|:Effects|:Combat|:Scene|:Route|:Next turn|:Road band|:Objects|:Projection|:Raster|:VISE Menu|:Bug report|!Record session|!Stop recording|!Send report'
};
for(const name in pages)pages[name]=pages[name].split('|');
const tabs=Object.keys(pages).slice(0,4);
const alias={'Camera enabled':'CineCam',FOV:'Field of view','Follow speed':'Smoothing','Road line':'Road band','Named preset':'Preset'};
const help={
 "Named preset": "Use Left and Right to pick a view. CineCam remembers the preset for your vehicle class.",
 "Override preset": "Press Home to use one preset across supported vehicles.",
 "Assign class": "Use the arrows to pick a class. Click the row or press Enter to assign the preset on screen.",
 "Clear class assignment": "Forget the preset for the class selected above.",
 "Restore factory values": "Reset the selected built-in for every class that uses it.",
 "Forced preset": "Left and Right pick the preset the override loads. Built-in and custom presets both work.",
 "Save as new preset": "Type a name, then Enter. Leave the suggested name for Custom 1, Custom 2, and so on. Up to 10.",
 "Camera enabled": "Turns the CineCam driving camera on or off.",
 "Body": "The vehicle body CineCam detected for framing and burnout. Pin this vehicle if that is wrong.",
 "Pin this vehicle": "Left and Right pin this vehicle to a body when detection is wrong. The preset stays the same.",
 "Distance": "How far behind the car the camera floats. Rider and scooter looks can sit closer than 10 ft.",
 "Height": "How high above the car the camera floats. Rider looks can sit down at the bars. Chopper chase stays between 85 ft and 115 ft.",
 "Side": "Shifts the camera left or right of the ride. Use it for a handlebar or cockpit angle.",
 "Pitch": "How steeply the camera looks down. Positive pitch looks up from a low shot.",
 "FOV": "Camera field of view.",
 "Follow speed": "How quickly the camera swings around with the car. Higher is snappier.",
 "Reset to preset": "Restore the current named preset.",
 "Save preset": "Name a new copy. To overwrite the active view, use Save to under Presets.",
 "More options": "Mode, garages and shops, look around, Auto-center, burnout zooms and the rest of setup.",
 "Turn arrows": "Neon chevrons over the lane at the next turn on your GPS route.",
 "Road line": "Chevrons follow your GPS route and turn red near the destination.",
 "Mission color": "Color while a mission route is active.",
 "Waypoint color": "Color for your own map waypoint.",
 "Brightness": "How bright the chevrons glow.",
 "Arrows": "How many arrows in the row, two chevrons each.",
 "Glow": "Strength of the neon light running along the chevrons. 0 turns it off.",
 "Road opacity": "How solid the road band is. Below 100% the game draws it dithered.",
 "Appear within": "Arrows start to appear when the turn is this close.",
 "Fade length": "How gradually the arrows fade out on approach.",
 "Hide closer than": "Arrows stay full until close, then ease out and are gone at this distance.",
 "Custom colors": "Red, green and blue sliders for mission and waypoint colors.",
 "Overlay theme": "Christmas is the 2.0 default. New Year 2027 uses the gold night look. CineCam is the regular brand theme.",
 "Units": "Units used for every distance in the menus.",
 "Camera extras": "Mode, garages and shops, reverse flip, collision, look around, drone zoom, Auto-center and burnout zooms.",
 "Language": "English, Spanish, Russian, Ukrainian, French, German or Portuguese. Names you typed yourself stay as saved.",
 "Input": "Controller or MKB. On MKB, move the mouse to look around. Set the game's Vehicle camera auto-center to Off.",
 "Effects": "Speed, nitro and drift: lens punch, rumble, streaks and the drift cam.",
 "Combat": "How the mod steps aside while you aim or shoot from a vehicle.",
 "Hotkeys": "Rebind the menu and camera keys.",
 "Saved settings": "Save the live look, family zoom, Auto-center and theme.",
 "About": "Credits, version and the CineCam disclaimer.",
 "Debug": "Live state of the camera, route, arrows and probes.",
 "Bug report": "Not recording. CineCam collects nothing from a ride until you record it.",
 "Record session": "Start recording this ride. The site preview does not save a real session.",
 "Stop recording": "Stop recording when you have the moment. Nothing is sent yet.",
 "Send report": "Send this recording. You can stay in the game.",
 "Close": "Close the CineCam menu.",
 "Input mode": "Controller looks with the right stick. MKB looks with the mouse. MKB sets Auto-center to Off.",
 "Mode": "Hotkey: the camera key switches the view. Auto: it turns on when you get in a vehicle.",
 "Off in garages and shops": "On: CineCam stands down completely in garages, mod shops and car shops, and comes back when you drive out.",
 "Off during missions": "On: CineCam stays off for every story mission. Off: missions keep CineCam while you drive, and firefights and passenger seats still stay vanilla.",
 "Reverse flip": "With a controller, backing up swings the chase shot to the front. A mouse keeps its own angle.",
 "Camera collision": "Keep the camera out of walls, hulls and low ceilings, and keep your car in the shot.",
 "Look around": "The shot follows the gameplay camera. Mouse and stick look stay with the game. Flying drone, Dynamic drone and Chopper chase keep CineCam's own shot.",
 "Auto-center": "Match the game's Vehicle camera auto-center. Console is vanilla. Off keeps the look. 1.5 s waits 1.5 seconds after you let go. More > Input > MKB sets this to Off.",
 "Drone zoom in": "Tightest lens the drone may use. Lower FOV is more zoomed in.",
 "Drone zoom out": "Widest lens the drone may use. Higher FOV is more zoomed out.",
 "Close family zoom": "Burnout and 360 shot for cars and motorcycles. Default Close.",
 "Mid family zoom": "Burnout and 360 shot for SUVs, vans and pickups. Default Mid.",
 "Far family zoom": "Burnout and 360 shot for trucks and buses. Default Far.",
 "Reset burnout zooms": "Put each family back on its own shot.",
 "Drunk cam": "A woozy GTA IV style sway for cars and bikes. Other vehicles stay steady.",
 "Intensity": "How far the camera sways and tilts.",
 "Sway speed": "How fast the sway drifts.",
 "Speed rumble": "A light, fast rumble at high speed.",
 "Nitro effects": "Everything below kicks in while nitro fires.",
 "FOV punch": "The most nitro widens the lens, at the peak of the punch, on any preset.",
 "Camera kick": "The camera drops back and down, as if the car pulls away from it.",
 "Rumble": "A strong, fast shake while boosting.",
 "Edge streaks": "White speed lines racing past the edges of the screen.",
 "3D wind streaks": "Faint white streaks of wind in the world, rushing past the car.",
 "Drift cam": "While you slide, the camera follows where the car travels, so you see its side.",
 "Drift freedom": "How much of the slide the camera lets show. Saved with camera presets.",
 "Mission preset": "Cycle preset colors with Left and Right.",
 "Mission red": "Red channel, 0 to 255.",
 "Mission green": "Green channel, 0 to 255.",
 "Mission blue": "Blue channel, 0 to 255.",
 "Mission hex": "Type a hex color such as FF69B4.",
 "Waypoint preset": "Cycle preset colors with Left and Right.",
 "Waypoint red": "Red channel, 0 to 255.",
 "Waypoint green": "Green channel, 0 to 255.",
 "Waypoint blue": "Blue channel, 0 to 255.",
 "Waypoint hex": "Type a hex color such as 5AC8FA.",
 "Reset colors": "Barbie Pink for missions, Light Blue for waypoints.",
 "Hand off camera on aim": "Glide to the game's drive-by camera while you aim or shoot.",
 "Hide arrows in combat": "Fade the arrows out while you aim or shoot.",
 "Blend duration": "How long the camera glide takes.",
 "Return delay": "Quiet time before CineCam comes back.",
 "Aim intent key": "Start the handoff the moment the aim key is pressed.",
 "Aim key": "Press Enter, then the key or button you aim with.",
 "Open menu": "Press Enter, then the new key or pad button.",
 "Toggle CineCam": "Press Enter, then the new key or pad button.",
 "Override preset key": "Switches the override preset on and off. Pick the forced preset on the Presets tab.",
 "Reset hotkeys": "F2 for the menu, F3 for the camera and Home for the override preset.",
 "Save settings": "Save the current setup, including class choices and edits to built-in presets.",
 "Load saved settings on start": "On: every game start or mod restart loads your saved settings. Off: CineCam starts where you left off.",
 "Load saved settings now": "Go back to your saved settings, dropping any changes since.",
 "Delete saved settings": "Forget the saved settings. CineCam starts where you left off.",
 "Probes see foliage": "Test switch. Off: camera collision ignores trees, bushes and leaves."
};
const defs={},sliders={},choices={'Pin this vehicle':bodies,Units:['Imperial (ft)','Metric (m)'],'Overlay theme':seasons,Language:['English','Español','Русский','Українська','Français','Deutsch','Português'],Mode:['Hotkey','Auto'],'Input mode':['Controller','MKB'],'Auto-center':['Console','Off','1.5 s']};
for(const rows of Object.values(pages))for(const code of rows){
 const key=code.replace(/^[:!@>?]/,''),o=optionsData.find(d=>d.name===(alias[key]||key));
 if(o){help[key]=help[key]||o.help;
 if(o.range==='On / Off')defs[key]=o.label==='On';
 else if(o.range.includes(' to ')&&/^[-+0-9]/.test(o.label)){
  const [lo,hi]=o.range.replace('Off','0').match(/-?\d+(?:\.\d+)?/g).map(Number);
  const unit=o.label.replace(/^[-+0-9. ]+/,'').replace('deg','°');
  sliders[key]=[lo,hi,unit==='s'?.05:unit==='x'?.05:hi<=12&&key!=='Arrows'?.1:1,unit];defs[key]=parseFloat(o.label)
 }}
}
sliders.Side=[-7,7,.5,'ft'];sliders.Height=[1.3,30,.5,'ft'];
defs['Off during missions']=false;defs['Forced preset']=null;
const zoom=['Close','Mid','Far'];zoom.forEach(n=>{choices[n+' family zoom']=zoom;defs[n+' family zoom']=n});
choices['Assign class']=bodies.slice(1);
Object.assign(defs,{'Assign class':'Sports',classes:{},builtins:{}});
const binds={'Open menu':'F2','Toggle CineCam':'F3','Override preset key':'Home'};
Object.assign(defs,binds,{'Aim key':'Right Mouse','Aim intent key':true,'Pin this vehicle':'Auto',Units:'Imperial (ft)','Overlay theme':'Christmas',Language:'English',Mode:'Auto','Input mode':'Controller','Auto-center':'Console',Mission:'FF69B4',Waypoint:'5AC8FA',Preset:0,'Load saved settings on start':false,'Probes see foliage':false});
let state={...defs},custom=[],profile=null,modified=false,pg='Camera',stack=[],pointer=0,closed=false,capture=null,last='—',noteTimer;
const keyName=r=>r.replace(/^[:!@>?]/,'');
const presetName=i=>presets[i]?.[0]||custom[i-10]?.name;
const activeName=()=>presetName(state.Preset)||'Custom';
function remember(body){
 state.classes={...state.classes,[body]:state.Preset}
}
const user=()=>custom[state.Preset-10];
const isFlight=()=>[6,7,8].includes(state.Preset);
function persist(){
 try{localStorage.setItem('cinecam-overlay-v3',JSON.stringify({state,custom,profile,modified}))}catch{}
}
try{let saved=JSON.parse(localStorage.getItem('cinecam-overlay-v3'));if(saved){custom=saved.custom;profile=saved.profile;state={...defs,...saved.state};modified=saved.modified;if(state['Load saved settings on start']&&profile)restore()}}catch{}
state['Overlay theme']=activeSeason(true);
function restore(){if(profile){let load=state['Load saved settings on start'];state={...defs,...profile,'Load saved settings on start':load};if(state.Preset>=10&&!user())state.Preset=0;modified=false}}
function applyPreset(i,rememberPick=false){
 state.Preset=i;
 if(i<10){
 const [,d,h,f,x]=presets[i];
 for(const k of presetKeys)state[k]=defs[k];
 Object.assign(state,{Distance:d,Height:h,FOV:f,'Effects strength':x,Side:i===3?-.2:0,Pitch:({2:-13,3:-10,4:0})[i]??-6,'Follow speed':[3,4].includes(i)?8:2.5},state.builtins[i])
 }
 else if(user())Object.assign(state,user().data);
 if(rememberPick)remember(info('Body'));
 modified=false;persist()
}
const presetKeys=['Distance','Height','Side','Pitch','FOV','Follow speed','Reverse flip','Look around',...pages.Effects].filter(k=>k in defs);
function snapshot(){return Object.fromEntries(presetKeys.map(k=>[k,state[k]]))}
function sceneUpdate(){
 sliders.Height=state.Preset===8?[85,115,.5,'ft']:[1.3,30,.5,'ft'];
 $('reopen').hidden=!closed;
 if(document.body.dataset.theme!==state['Overlay theme']){document.body.dataset.theme=state['Overlay theme'];setTheme(state['Overlay theme'])}
}
function format(k){const u=sliders[k]?.[3]||'';return u==='ft'&&state.Units==='Metric (m)'?(state[k]*.3048).toFixed(1)+' m':state[k]+(u==='ft'||u==='s'?' ':'')+u}
function toast(s){let e=$('toast');if(!e)return;clearTimeout(noteTimer);e.textContent=s;e.hidden=false;noteTimer=setTimeout(()=>e.hidden=true,1800)}
function go(name,sub=false,index){
 if(sub)stack.push([pg,pointer]);else stack=[];
 pg=name;closed=false;pointer=index??pages[pg].findIndex(r=>r[0]!==':');draw(true)
}
function back(){if(stack.length){[pg,pointer]=stack.pop();draw(true)}else closeHud()}
function closeHud(){closed=true;hud.hidden=true;sceneUpdate();$('reopen').focus({preventScroll:true})}
function colorKey(k){return k.split(' ')[0]}
const hexbyte=n=>n.toString(16).toUpperCase().padStart(2,'0');
function change(k,dir){
 const group=colorKey(k),chan=['red','green','blue'].indexOf(k.split(' ')[1]);
 if(k==='Preset'||k==='Named preset'){let n=10+custom.length;applyPreset((state.Preset+n+dir)%n,true)}
 else if(k==='Override preset'){
 state[k]=!state[k];if(state[k]){state['Forced preset']=state['Forced preset']??state.Preset;applyPreset(state['Forced preset'])}
 else applyPreset(state.classes[info('Body')]??0)
 }
 else if(k==='Forced preset'){
 const total=presets.length+custom.length;
 state[k]=((state[k]??state.Preset)+dir+total)%total;
 if(state['Override preset'])applyPreset(state[k])
 }
 else if(k==='Look around'&&isFlight())return toast('Locked in flight');
 else if(typeof state[k]==='boolean')state[k]=!state[k];
 else if(choices[k]){const c=choices[k];state[k]=c[(c.indexOf(state[k])+dir+c.length)%c.length]}
 else if(sliders[k]){const [l,h,s]=sliders[k];state[k]=+Math.min(h,Math.max(l,state[k]+dir*s)).toFixed(2)}
 else if(['Mission','Waypoint'].includes(group)){
 let hex=state[group];
 if(chan>=0){let v=hex.match(/../g);v[chan]=hexbyte(Math.max(0,Math.min(255,parseInt(v[chan],16)+dir*5)));state[group]=v.join('')}
 else{let c=Object.values(palette),i=c.indexOf(hex);state[group]=c[i===-1?(dir>0?0:9):(i+dir+10)%10]}
 }else return;
 if(k==='Input mode'&&state[k]==='MKB')state['Auto-center']='Off';
 if(sliders[k]||pg==='Effects')modified=true;
 persist();draw(true)
}
function naming(k){
 const hex=k.endsWith(' hex'),key=colorKey(k),ren=k==='Rename';
 if(!hex&&!ren&&custom.length>=10)return toast('All 10 slots are in use');
 let count=1;while(custom.some(o=>o.name==='Custom '+count))count++;
 const initial=hex?state[key]:ren?user().name:'Custom '+count;
 const form=make('form'),input=make('input');input.value=initial;input.maxLength=hex?6:36;input.required=true;input.pattern=hex?'[A-Fa-f0-9]{6}':'[A-Za-z0-9 _\\-]+';input.setAttribute('aria-label',k);
 const cancel=btn('Cancel',()=>draw(true));cancel.type='button';form.append(input,make('button','Save'),cancel);$('hint').replaceChildren(form);
 form.onsubmit=e=>{e.preventDefault();const val=input.value.trim();if(!val)return;
 if(hex)state[key]=val.toUpperCase();else if(ren)user().name=val;else{custom.push({name:val,data:snapshot()});state.Preset=9+custom.length;remember(info('Body'));modified=false}
 persist();draw(true);toast('Saved')};
 input.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')draw(true)};input.select()
}
function act(k){
 if(k==='Close')return closeHud();
 if(k==='Record session'||k==='Stop recording'||k==='Send report')return toast('Preview only. In the game, record the session, stop it, then press Send report.');
 if(['Rename','Delete'].includes(k)&&!user())return toast('Select a custom preset first');
 if(k.endsWith(' hex')||['Rename','Save as new preset','Save preset'].includes(k))return naming(k);
 if(k==='Save to'){
  if(user())user().data=snapshot();
  else state.builtins={...state.builtins,[state.Preset]:snapshot()};
  remember(info('Body'));modified=false
 }
 if(k==='Assign class')remember(state[k]);
 if(k==='Clear class assignment'){
  state.classes={...state.classes};
  delete state.classes[state['Assign class']]
 }
 if(k==='Restore factory values'){
  if(user())return toast('Select a built-in preset first');
  state.builtins={...state.builtins};
  delete state.builtins[state.Preset];
  applyPreset(state.Preset)
 }
 if(k==='Delete'){
  const removed=state.Preset;
  for(const entry of [state,profile]){
   if(!entry)continue;
   if(entry['Forced preset']===removed){entry['Forced preset']=null;entry['Override preset']=false}
   else if(entry['Forced preset']>removed)entry['Forced preset']--;
   entry.classes={...entry.classes};
   for(const [body,i] of Object.entries(entry.classes)){
    if(i===removed)delete entry.classes[body];
    else if(i>removed)entry.classes[body]--
   }
   if(entry.Preset===removed)entry.Preset=0;
   else if(entry.Preset>removed)entry.Preset--
  }
  custom.splice(removed-10,1);modified=true
 }
 if(k==='Reset to preset')applyPreset(state.Preset);
 if(k==='Reset hotkeys')Object.assign(state,binds);
 if(k==='Reset colors')Object.assign(state,{Mission:defs.Mission,Waypoint:defs.Waypoint});
 if(k==='Reset burnout zooms')zoom.forEach(n=>state[n+' family zoom']=n);
 if(k==='Save settings')profile={...state};
 if(k==='Load saved settings now'){if(!profile)return toast('No saved settings');restore()}
 if(k==='Delete saved settings')profile=null;
 persist();draw(true);toast('Done')
}
function activate(code){
 if(!code)return;
 const k=keyName(code);
 if(code.startsWith('>'))return go(({'Custom colors':'Colors','More options':'More'})[k]||k,true);
 if(code.startsWith('!')||k==='Assign class')return act(k);
 if(code.startsWith('@')){capture=k;clearTimeout(window.bindTimer);window.bindTimer=setTimeout(()=>finishBind(''),8000);$('hint').textContent='Press a key or button · Esc cancels';return}
 if(!sliders[k])change(k,1)
}
function finishBind(value){if(!capture)return;clearTimeout(window.bindTimer);if(value)state[capture]=value;capture=null;persist();draw(true);toast(value?'Bound to '+value:'Rebind cancelled')}
function info(k){
 return ({Body:state['Pin this vehicle']==='Auto'?(state.vehicle||'Sports'):state['Pin this vehicle'],Saved:profile?'Yes':'No','Also in VISE Menu':'F4 / Insert','VISE Menu':'F4 / Insert',Camera:activeName(),'Last key':last,Effects:state['Effects strength']+'×','Chopper beam':state['Chase helicopter light beam']?'On':'Off','Road band':state['Road line']?'On':'Off',Disclaimer:'','Bug report':'Not recording'})[k]??'No telemetry'
}
function value(k){
 if(k==='Assign class')return state[k]+' · '+(presetName(state.classes[state[k]])||'Default');
 if(k==="Overlay theme"&&state[k]==='New Year')return 'New Year 2027';
 if(k==='Forced preset'){const n=state[k]??state.Preset;return presets[n]?.[0]||custom[n-10]?.name||activeName()}
 if(k==='Preset'||k==='Named preset')return activeName()+(modified?' *':'');
 const g=colorKey(k);if(g==='Mission'||g==='Waypoint'){
 const c=['red','green','blue'].indexOf(k.split(' ')[1]);if(c>=0)return parseInt(state[g].slice(c*2,c*2+2),16);
 return Object.keys(palette).find(n=>palette[n]===state[g])||'Custom'}
 return state[k]
}
function highlight(scroll){
 const els=[...hud.querySelectorAll('.item')];els.forEach((e,i)=>e.classList.toggle('on',pointer===i));$('navtabs').classList.toggle('on',pointer===-1);
 const e=els[pointer],box=$('rows');
 if(scroll&&e){const y=e.offsetTop;if(y<box.scrollTop)box.scrollTop=y;else if(y+e.offsetHeight>box.clientHeight+box.scrollTop)box.scrollTop=y+e.offsetHeight-box.clientHeight}
 if(!hud.querySelector('form')&&!capture)$('hint').textContent=pointer<0?'← → Switch tab · ↓ Enter menu':help[keyName(pages[pg][pointer])]||'Use arrows to adjust or Enter to select.'
}
function draw(focus=false){
 sceneUpdate();hud.hidden=false;hud.classList.toggle('wide',pg==='Debug');
 let prior=$('rows')?.scrollTop||0,same=hud.dataset.page===pg;hud.dataset.page=pg;
 hud.innerHTML='<div class="mast"><img class="wordmark" alt="CineCam" src="'+themeLogo(state['Overlay theme'])+'"><strong>V2.1.2</strong></div><div id="navtabs"></div><div id="rows"></div><div id="foot"></div><div id="hint"></div><div id="toast" hidden role="status"></div>';
 const root=tabs.includes(pg)?pg:pg==='Colors'?'Navigation':'More';
 tabs.forEach(t=>{let b=btn(t,()=>go(t));b.classList.toggle('active',t===root);$('navtabs').append(b)});
 if(pg==='About'){
 $('rows').innerHTML='<div class="about"><strong>CineCam &nbsp; V2.1.2</strong><br>Driving cameras for GTA VI story mode.<b>THANKS</b>VISE by letilav0 and contributors<b>DISCLAIMER</b>Independent fan project for single-player use.</div>';
 $('hint').hidden=true
 }else pages[pg].forEach((code,i)=>{
 const k=keyName(code),r=make('div','','item');let label=k;
 if(k==='Save to')label+=' '+activeName();
 if(['Rename','Delete'].includes(k))label+=' '+(user()?user().name:'preset (custom only)');
 r.append(make('span',label));$('rows').append(r);
 if(code[0]===':'){r.append(make('span',info(k)));return}
 r.onmouseenter=()=>{if(hud.querySelector('form')||capture)return;pointer=i;highlight(false)};
 r.onclick=e=>{if(hud.querySelector('form')||capture)return;pointer=i;highlight(false);hud.focus({preventScroll:true});if(e.target.tagName!=='INPUT')activate(code)};
 if(code[0]==='>')r.append(make('b','›'));
 else if(code[0]==='@')r.append(make('strong',state[k]+(k==='Aim key'&&!state['Aim intent key']?' (off)':'')));
 else if(code[0]==='!'){if(k.endsWith(' hex'))r.append(make('b','#'+state[colorKey(k)]))}
 else if(code[0]==='?')r.append(make('b','ⓘ'));
 else if(sliders[k]){
 let x=make('input'),y=make('output',format(k));x.type='range';[x.min,x.max,x.step]=sliders[k];if(k==='Height'&&state.Preset!==8){x.min=1.3;x.step=.1;}if(k==='Side'&&state.Side===-.2)x.step=.1;x.value=state[k];x.setAttribute('aria-label',k);
 const paint=()=>x.style.setProperty('--fill',100*(x.value-x.min)/(x.max-x.min)+'%');paint();x.oninput=()=>{paint();state[k]=['Side','Height'].includes(k)?Math.max(+x.min,Math.round(+x.value*2)/2):+x.value;x.value=state[k];paint();y.textContent=format(k);modified=true;persist();sceneUpdate()};r.append(x,y)
 }else if(typeof state[k]==='boolean'){
 let t=make('button','','toggle');t.setAttribute('aria-label',k);t.setAttribute('aria-pressed',String(state[k]&&!(k==='Look around'&&isFlight())));t.disabled=k==='Look around'&&isFlight();r.append(t)
 }else{
 const c=make('div','','cycle');if(['Mission','Waypoint'].includes(colorKey(k)))c.style.borderLeft='10px solid #'+state[colorKey(k)];
 for(const d of [-1,1]){let b=btn(d<0?'‹':'›',e=>{e.stopPropagation();pointer=i;change(k,d)});b.setAttribute('aria-label',(d<0?'Previous ':'Next ')+k);c.append(b);if(d===-1)c.append(make('span',value(k)))}r.append(c)
 }
 });
 $('foot').append(btn(stack.length?'‹ Back':'Close',back),make('span',pg==='About'?'Esc  Back':'Mouse or arrows　 Enter　 Esc Close'));
 if(same)$('rows').scrollTop=prior;else motion.reveal($('rows'));highlight(true);
 if(focus)hud.focus({preventScroll:true})
}
function dispatch(k){
 if(capture){finishBind(k==='Escape'?'':k);return}
 last=k;
 if(k===state['Open menu'])return closed?go('Camera'):closeHud();
 if(k===state['Toggle CineCam']){state['Camera enabled']=!state['Camera enabled'];persist();if(closed)sceneUpdate();else draw(true);return}
 if(closed)return;
 if(k==='Escape')return pg==='About'?back():closeHud();
 if(k===state['Override preset key'])return change('Override preset',1);
 if(k==='Backspace')return back();
 const rows=pages[pg],dir=['ArrowDown','ArrowRight'].includes(k)?1:-1;
 if(k==='ArrowUp'||k==='ArrowDown'){
 if(pointer===-1){if(dir>0)pointer=rows.findIndex(r=>r[0]!==':')}
 else if(dir<0&&pointer===rows.findIndex(r=>r[0]!==':'))pointer=-1;
 else do{pointer=(pointer+dir+rows.length)%rows.length}while(rows[pointer][0]===':');
 highlight(true)
 }else if(k==='ArrowLeft'||k==='ArrowRight'){
 if(pointer<0){const idx=tabs.indexOf($('navtabs').querySelector('.active').textContent);go(tabs[(idx+dir+4)%4],false,-1)}
 else if(!/^[!@>?]/.test(rows[pointer]))change(rows[pointer],dir)
 }else if(k==='Enter')activate(rows[pointer])
}
$('stage').addEventListener('keydown',e=>{
 if(e.target.closest('#live')&&!capture&&e.key==='Enter')return;
 if(e.target.closest('form')||e.key==='Tab'||e.metaKey||e.ctrlKey||e.altKey)return;
 if(!capture&&![state['Open menu'],state['Toggle CineCam'],'ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Backspace','Escape','Enter'].includes(e.key))return;
 if(closed&&e.key==='Enter')return;e.preventDefault();if(!e.repeat||e.key.startsWith('Arrow'))dispatch(e.key)
});
$('stage').oncontextmenu=e=>{e.preventDefault();if(!capture&&!closed)back()};
$('stage').addEventListener('mousedown',e=>{if(capture){e.preventDefault();finishBind(['Left Mouse','Middle Mouse','Right Mouse'][e.button]||'Mouse '+e.button)}},true);
$('reopen').onclick=()=>go('Camera');
$('season').onclick=()=>{state['Overlay theme']=seasons[(seasons.indexOf(state['Overlay theme'])+1)%3];persist();if(closed)sceneUpdate();else draw()};
draw();
let padHeld='',repeatAt=0;
function poll(t){
 requestAnimationFrame(poll);
 if(!$('stage').contains(document.activeElement)||!navigator.getGamepads||hud.querySelector('form'))return;
 let p;try{p=Array.from(navigator.getGamepads()).find(Boolean)}catch{return}if(!p)return;
 const i=p.buttons.findIndex(b=>b.pressed),names=['A','B','X','Y','LB','RB','LT','RT','BACK','START','LS','RS','DPAD_UP','DPAD_DOWN','DPAD_LEFT','DPAD_RIGHT'];
 let k=i===17?'Share':names[i],axes=p.axes.slice(0,state['Input mode']==='MKB'?2:4),mag=Math.max(...axes.map(Math.abs));
 if(!k&&mag>(padHeld ? .35 : .55)){let j=axes.findIndex(x=>Math.abs(x)===mag);k=j%2?(axes[j]>0?'DPAD_DOWN':'DPAD_UP'):(axes[j]>0?'DPAD_RIGHT':'DPAD_LEFT')}
 if(!k){padHeld='';return}
 if(k===padHeld&&(!k.startsWith('DPAD')||t<repeatAt))return;
 repeatAt=t+(padHeld===k?(mag>.92?30:60):350);padHeld=k;
 if(capture||k===state['Open menu']||k===state['Toggle CineCam'])dispatch(k);
 else dispatch(({A:'Enter',B:'Backspace',DPAD_UP:'ArrowUp',DPAD_DOWN:'ArrowDown',DPAD_LEFT:'ArrowLeft',DPAD_RIGHT:'ArrowRight'})[k]||k)
}
requestAnimationFrame(poll);


followTheme(name=>{if(name!==state["Overlay theme"]){state["Overlay theme"]=name;if(closed)sceneUpdate();else draw()}});watchSeason(name=>{state['Overlay theme']=name;if(closed)sceneUpdate();else draw()});snowfall();

const fitHUD=()=>{
 const box=$('stage'),mobile=matchMedia('(max-width: 900px)').matches;
 const scale=Math.min(1,box.clientWidth/(mobile?460:710),box.clientHeight/(mobile?820:950));
 box.style.setProperty('--size',scale)
};
new ResizeObserver(fitHUD).observe($('stage'));fitHUD();
