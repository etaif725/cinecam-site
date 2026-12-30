const hud=$('hud'), palette={'Barbie Pink':'FF69B4','Light Blue':'5AC8FA','Coil Blue':'367AFF',White:'FFFFFF',Cyan:'00FFFF',Lime:'99FF00',Orange:'FF8800',Red:'FF3030',Purple:'AC55FF',Gold:'FFC744'};
const bodies='Auto|Super|Sports|Sports Classic|Muscle|Coupe|Compact|Sedan|SUV|Pickup|Van|Off-road|Buggy|Cart|Quad|Motorcycle|Off-road motorcycle|Electric scooter|Bicycle|Large|Boat|Aircraft'.split('|');
const pages={
 Home:'Preset|Camera enabled|Distance|Height|FOV|Picture look|Turn arrows',
 Presets:'Named preset|Override preset|Forced preset|!Save as new preset|>Actions|>Picture',
 Camera:'>Framing|>Effects|>Camera extras|>Combat|:Body|Pin this vehicle|!Reset to preset|!Save preset',
 Picture:'Picture look|Show original|Filmmaker Mode|>Color & light',
 'HUD Studio':'Vehicle HUD|HUD kit|>HUD dials|>Navigation|Override HUD',
 'Auto Drive':'Speed profile|Stop at destination|!Start drive|!Find parking|!Reverse park|!Park forward|!Reverse out',
 Settings:'>Display|>Language & units|>Input|>Saved settings|>Help|>About|!Close',
 Actions:'!Save to|Assign class|!Clear class assignment|!Restore factory values|!Rename|!Delete',
 Framing:'Framing only|Distance|Height|Side|Pitch|FOV|Follow speed',
 'Color & light':'Exposure|Saturation|Contrast',
 'HUD dials':'RPM|Fuel|Nitrous',
 Navigation:'Turn arrows|Road line|>Vehicle controls|Mission color|Waypoint color|>Colors|Brightness|Arrows|Glow|Road opacity|Appear within|Fade length|Hide closer than',
 'Vehicle controls':'Auto turn signals|Hazards on arrival',
 Display:'Layout|Overlay theme|Reduce motion',
 'Language & units':'Language|Units',
 Input:'Input mode|>Hotkeys',
 'Camera extras':'Mode|Off in garages and shops|Off during missions|Reverse flip|Camera collision|Look around|Auto-center|Drone auto-zoom|Drone zoom in|Drone zoom out|Close family zoom|Mid family zoom|Far family zoom|!Reset burnout zooms|Drunk cam|Intensity|Sway speed',
 Effects:'Effects strength|Crash slow-mo|Speed FOV|Speed rumble|Nitro effects|FOV punch|Camera kick|Rumble|Edge streaks|3D wind streaks|>Drift cam',
 'Drift cam':'Drift cam|Drift freedom|Tire smoke|Color mix|Drift trails',
 Colors:'Mission preset|Mission red|Mission green|Mission blue|!Mission hex|Waypoint preset|Waypoint red|Waypoint green|Waypoint blue|!Waypoint hex|!Reset colors',
 Combat:'Hand off camera on aim|Hide arrows in combat|Blend duration|Return delay|Aim intent key|@Aim key',
 Hotkeys:'@Open menu|@Toggle CineCam|@Override preset key|@Toggle Picture|!Reset hotkeys|:Also in VISE Menu',
 'Saved settings':'!Save settings|Load saved settings on start|!Load saved settings now|!Delete saved settings|:Saved',
 About:'?Credits',
 Help:'>Debug|>Bug report',
 Debug:':Camera|:Collision|Probes see foliage|:Last key|:Motion|:Effects|:Combat|:Scene|:Route|:Next turn|:Road band|:Objects|:Projection|:Raster|:VISE Menu',
 'Bug report':':Bug report|!Record session|!Stop recording|!Send report'
};
for(const name in pages)pages[name]=pages[name].split('|');
const tabs=['Home','Presets','Camera','Picture','HUD Studio','Auto Drive','Settings'];
const alias={'Camera enabled':'CineCam',FOV:'Field of view','Follow speed':'Smoothing','Named preset':'Preset'};
const labels={Preset:'Camera preset',FOV:'Field of view','Camera enabled':'Camera','Named preset':'Camera preset'};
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
 "Side": "Shifts the camera left or right of the ride. Use it for a handlebar or cockpit angle.",
 "Pitch": "How steeply the camera looks down. Positive pitch looks up from a low shot.",
 "Follow speed": "How quickly the camera swings around with the car. Higher is snappier.",
 "Reset to preset": "Restore the current named preset.",
 "Save preset": "Name a new copy. To overwrite the active view, use Save to under Presets.",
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
 "Overlay theme": "Change the site theme without changing your layout.",
 "Units": "Auto uses Imperial for English and Metric for other languages.",
 "Language": "Setup installs English plus your choice. This website preview stays in English.",
 "Height": "Raise the camera to see over traffic. Lower it for a closer view of the car.",
 "FOV": "Widen the lens to see more of the lanes beside you.",
 "Navigation": "Adjust route markers and automatic signals here.",
 "Vehicle controls": "Set turn signals and arrival hazards independently.",
 "HUD dials": "Switch off all three optional dials to keep just your speed.",
 "Start drive": "Supported builds only. Set a waypoint in a road car in free roam.",
 "Display": "Choose a layout and theme. Reduce motion skips menu transitions.",
 "Help": "View diagnostics or record a problem in the game.",
 "Color & light": "Fine-tune a saved look. Picture leaves HUD colors alone.",
 "Framing": "Adjust the position and lens of your camera.",
 "Actions": "Assign a camera to a class or manage your saved presets.",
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
 "Auto-center": "Match the game's Vehicle camera auto-center. Console is vanilla. Off keeps the look. 1.5 s waits 1.5 seconds after you let go. Settings → Input → MKB sets this to Off.",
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
 "Reset hotkeys": "F2 opens Studio. F3 switches the camera, Home toggles the override and End toggles Picture.",
 "Save settings": "Save the current setup, including class choices and edits to built-in presets.",
 "Load saved settings on start": "On: every game start or mod restart loads your saved settings. Off: CineCam starts where you left off.",
 "Load saved settings now": "Go back to your saved settings, dropping any changes since.",
 "Delete saved settings": "Forget the saved settings. CineCam starts where you left off.",
 "Probes see foliage": "Test switch. Off: camera collision ignores trees, bushes and leaves."
};
const defs={},sliders={},choices={
 'Pin this vehicle':bodies,Units:['Auto','Imperial (ft)','Metric (m)'],'Overlay theme':seasons,
 Language:['English','Español','Русский','Українська','Français','Deutsch','Português','עברית','العربية','فارسی','اردو','日本語','한국어','繁體中文'],
 Mode:['Hotkey','Auto'],'Input mode':['Controller','MKB'],'Auto-center':['Console','Off','1.5 s'],
 'Picture look':['Original','Vanilla Enhanced','Night drive','Neon After Dark','The One','Saturday Hue','Quarter Mile','Cape Hour'],
 'HUD kit':['Sedan ABS','Street tuner','Formula carbon','Walnut classic','Bike analog','Bike OLED','Scooter LCD','Marine','Aviation'],
 'Speed profile':['Sloth','Chill','Standard','Hurry','Mad Max'],
 'Tire smoke':['Off','Mist','Dense'],'Drift trails':['Off','Neon','Ember'],
 Layout:['Sidepanel','Blueprint','Compact']
};
for(const [key,list] of Object.entries(choices))defs[key]=list[0];
for(const k of ['Exposure','Saturation','Contrast']){sliders[k]=[-100,100,1,'%'];defs[k]=0}
Object.assign(defs,{'Speed profile':'Hurry','Override HUD':false,RPM:true,Fuel:true,Nitrous:true,'Reduce motion':false,'Picture enabled':true});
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
const binds={'Open menu':'F2','Toggle CineCam':'F3','Override preset key':'Home','Toggle Picture':'End'};
Object.assign(defs,binds,{'Aim key':'Right Mouse','Aim intent key':true,'Pin this vehicle':'Auto',Units:'Auto','Overlay theme':'Christmas',Language:'English',Mode:'Auto','Input mode':'Controller','Auto-center':'Console',Mission:'FF69B4',Waypoint:'5AC8FA',Preset:presets.findIndex(p=>p[0]==='Vanilla close'),'Load saved settings on start':false,'Probes see foliage':false});
let state={...defs},custom=[],profile=null,modified=false,pg='Home',stack=[],pointer=3,closed=false,capture=null,last='—',noteTimer;
const keyName=r=>r.replace(/^[:!@>?]/,'');
const presetName=i=>presets[i]?.[0]||custom[i-presets.length]?.name;
const activeName=()=>presetName(state.Preset)||'Custom';
function remember(body){
 state.classes={...state.classes,[body]:state.Preset}
}
const user=()=>custom[state.Preset-presets.length];
const isFlight=()=>[6,7,8].includes(state.Preset);
function persist(){
 try{localStorage.setItem('cinecam-studio-v3',JSON.stringify({state,custom,profile,modified}))}catch{}
}
try{let saved=JSON.parse(localStorage.getItem('cinecam-studio-v3'));if(saved){custom=saved.custom;profile=saved.profile;state={...defs,...saved.state};modified=saved.modified;if(state['Load saved settings on start']&&profile)restore()}}catch{}
state['Overlay theme']=activeSeason(true);
function restore(){if(profile){let load=state['Load saved settings on start'];state={...defs,...profile,'Load saved settings on start':load};if(state.Preset>=presets.length&&!user())state.Preset=defs.Preset;modified=false}}
function applyPreset(i,rememberPick=false){
 state.Preset=i;
 if(i<presets.length){
 const [,d,h,f,x]=presets[i];
 for(const k of presetKeys)state[k]=defs[k];
 Object.assign(state,{Distance:d,Height:h,FOV:f,'Effects strength':x,Side:i===3?-.2:0,Pitch:[-6,-18,-13,-10,0,-4,-12,-12,-38,-12,-10,-13][i],'Follow speed':[2.5,4,4,8,8,7,3.5,3.5,2.2,6,6,6][i],'Drift freedom':[85,35,60,30,30,30,35,35,30,0,0,0][i]},state.builtins[i])
 }
 else if(user())Object.assign(state,user().data);
 if(rememberPick)remember(info('Body'));
 modified=false;persist()
}
const presetKeys=['Distance','Height','Side','Pitch','FOV','Follow speed','Reverse flip','Look around',...pages.Effects,'Drift cam','Drift freedom'].filter(k=>k in defs&&k!=='Crash slow-mo');
if(state.Distance===undefined)applyPreset(defs.Preset);

function snapshot(){return Object.fromEntries(presetKeys.map(k=>[k,state[k]]))}
function sceneUpdate(){
 sliders.Height=state.Preset===8?[85,115,.5,'ft']:[1.3,30,.5,'ft'];
 $('reopen').hidden=!closed;
 syncLayout();
 if(document.body.dataset.theme!==state['Overlay theme']){document.body.dataset.theme=state['Overlay theme'];setTheme(state['Overlay theme'])}
}
function format(k){const u=sliders[k]?.[3]||'';return u==='ft'&&(state.Units==='Metric (m)'||state.Units==='Auto'&&state.Language!=='English')?(state[k]*.3048).toFixed(1)+' m':state[k]+(u==='ft'||u==='s'?' ':'')+u}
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
 if(k==='Preset'||k==='Named preset'){let n=presets.length+custom.length;applyPreset((state.Preset+n+dir)%n,true)}
 else if(k==='Override preset'){
 state[k]=!state[k];if(state[k]){state['Forced preset']=state['Forced preset']??state.Preset;applyPreset(state['Forced preset'])}
 else applyPreset(state.classes[info('Body')]??defs.Preset)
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
 if(hex)state[key]=val.toUpperCase();else if(ren)user().name=val;else{custom.push({name:val,data:snapshot()});state.Preset=presets.length+custom.length-1;remember(info('Body'));modified=false}
 persist();draw(true);toast('Saved')};
 input.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')draw(true)};input.select()
}
function act(k){
 if(k==='Close')return closeHud();
 if(pg==='Auto Drive')return toast('In-game only · Requires a supported road car and build.');
 if(k==='Record session'||k==='Stop recording'||k==='Send report')return toast('To record a ride, open Settings → Help → Bug report in the game.');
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
   if(entry.Preset===removed)entry.Preset=defs.Preset;
   else if(entry.Preset>removed)entry.Preset--
  }
  custom.splice(removed-presets.length,1);modified=true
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
 if(code.startsWith('>'))return go(k,true);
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
 if(k==='Overlay theme'&&state[k]==='CineCam')return 'Classic';
 if(k==='Forced preset'){const n=state[k]??state.Preset;return presets[n]?.[0]||custom[n-presets.length]?.name||activeName()}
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
 const key=pointer<0?'Studio':keyName(pages[pg][pointer]);
 $('hintTitle').textContent=key==='Height'?'Camera height':labels[key]||key;
 if(!hud.querySelector('form')&&!capture)$('hint').textContent=pointer<0?'← → Switch tab · ↓ Enter menu':help[key]||'Use arrows to adjust or Enter to select.'
}
const layoutTabs=[...$('layouts').children];
function syncLayout(){
 const id=state.Layout.toLowerCase();
 $('stage').setAttribute('aria-labelledby',id);
 $('concept').href=`media/v3-${id}.webp`;
 $('concept').setAttribute('aria-label',`View ${state.Layout} concept art in a new tab`);
 for(const tab of layoutTabs){
  tab.setAttribute('aria-selected',String(tab.id===id));
  tab.tabIndex=tab.id===id?0:-1
 }
}
layoutTabs.forEach((tab,i)=>{
 tab.onclick=()=>{
  if(capture)finishBind('');
  state.Layout=tab.textContent;
  closed=false;
  persist();
  draw()
 };
 tab.onkeydown=e=>{
  const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:layoutTabs.length-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();
  const target=layoutTabs[(next+layoutTabs.length)%layoutTabs.length];
  target.focus();
  target.click()
 }
});
const iconPaths={
 Home:'M3 20V10l9-7 9 7v10h-6v-7H9v7Z',
 Presets:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 Camera:'M2 7h5l2-3h6l2 3h5v13H2Z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 Picture:'M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M16 8h.5',
 'HUD Studio':'M3 18a10 10 0 1 1 18 0Z M12 15l5-6',
 'Auto Drive':'M2 10l4-6h12l4 6v8H2Z M2 10h20 M6 14h2 M16 14h2',
 Settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
 'Camera enabled':'M12 2v10M6 5a9 9 0 1 0 12 0',
 Height:'M12 2v20M7 7l5-5 5 5M7 17l5 5 5-5',
 Distance:'M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5',
 FOV:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
 'Turn arrows':'M2 11L22 3l-8 19-3-8Z'
};
function studioIcon(k){
 const name=({Preset:'Camera','Picture look':'Picture'})[k]||k;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 svg.classList.add('studioIcon');
 svg.innerHTML=`<path d="${iconPaths[name]||iconPaths.Settings}"/>`;
 return svg
}
function updateDiagram(){
 const x=210-180*Math.sqrt((state.Distance-4)/62);
 const y=150-112*Math.sqrt(state.Height/115);
 const spread=state.FOV*1.35;
 const aim=148;
 $('measures').textContent=`${format('Distance')} back  ·  ${format('Height')} high`;
 $('schematic').innerHTML=`
  <path d="M10 167H490" stroke="currentColor" opacity=".5"/>
  <path d="M${x} ${y} L469 ${aim-spread} V${aim+spread}Z" fill="var(--beam)" opacity=".2"/>
  <path d="M${x} ${y} L435 154" stroke="var(--beam)" stroke-width="2" stroke-dasharray="6 6"/>
  <path transform="translate(${x} ${y})" d="M-32 0h12m-6 0v${167-y}m-6 0h12" stroke="var(--beam)" stroke-width="2"/>
  <path transform="translate(${x} ${y}) rotate(${Math.atan2(154-y,435-x)*180/Math.PI})" fill="currentColor" d="M-15-11h24v6l10-5v20L9 5v6h-24Z"/>
  <g fill="var(--paper)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">
   <path d="M260 151l-2-22 43-4q46-39 103 0l48 10 9 17-23 2q-16-35-34 0h-84q-17-35-36 0Z"/>
   <path d="M316 125q36-28 75 0Z M349 112v13 M262 135h18 M441 139h13"/>
   <g fill="currentColor"><circle cx="302" cy="153" r="14"/><circle cx="421" cy="153" r="14"/></g>
  </g>`
}
function switchPage(dir){
 const current=stack[0]?.[0]||pg;
 go(tabs[(tabs.indexOf(current)+dir+tabs.length)%tabs.length],false,-1)
}
function resetField(){
 if(pointer<0)return;
 const k=keyName(pages[pg][pointer]);
 if(k==='Preset'||k==='Named preset')applyPreset(defs.Preset);
 else if(k in defs){
  if(presetKeys.includes(k)){
   const prior=snapshot();
   applyPreset(state.Preset);
   delete prior[k];
   Object.assign(state,prior);
   modified=true
  }else state[k]=defs[k]
 }else return toast('Select a setting to reset');
 persist();draw(true)
}
function renderStudio(){
 const compact=state.Layout==='Compact',blueprint=state.Layout==='Blueprint';
 hud.innerHTML=`
  <div class="mast"><img class="wordmark" alt="CineCam"><strong></strong></div>
  <div id="navtabs"></div>
  <button id="leaveStudio"></button>
  <div class="studioHead"><div><strong id="studioTitle"></strong><span id="assignment"></span></div><button id="manage"></button></div>
  <div id="rows"></div>
  <div class="inspector">
   <div class="blueTitle"><span id="sideView"></span><strong id="blueName"></strong></div>
   <div class="helpText"><strong id="hintTitle"></strong><div id="hint"></div></div>
   <div class="diagram"><b id="measures"></b><svg id="schematic" viewBox="0 0 500 190" aria-hidden="true"></svg></div>
   <div class="summaryLine">Applies to <strong id="vehicle"></strong></div>
  </div>
  <div id="foot"><span></span><button id="resetField">Reset</button></div>
  <div id="toast" hidden role="status"></div>`;
 const body=info('Body'),root=stack[0]?.[0]||pg;
 hud.querySelector('.wordmark').src=themeLogo(state['Overlay theme']);
 hud.querySelector('.mast strong').textContent=body;
 for(const t of tabs){
  const b=btn(t,()=>go(t));
  b.prepend(studioIcon(t));
  b.classList.toggle('active',t===root);
  b.setAttribute('aria-pressed',String(t===root));
  $('navtabs').append(b)
 }
 const nav=$('navtabs'),active=nav.querySelector('.active');
 if(active&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
 $('leaveStudio').textContent=stack.length?'‹ Back':'Close';
 $('leaveStudio').onclick=back;
 $('studioTitle').textContent=pg==='Home'?(blueprint?'Quick controls':activeName()):pg;
 $('assignment').textContent=body+'   /   Class assignment';
 $('manage').textContent=blueprint?'Presets ›':'Manage presets ↗';
 $('manage').onclick=()=>go('Presets');
 $('sideView').textContent=body+'   /   Side view';
 $('blueName').textContent=activeName();
 $('vehicle').textContent=body;
 $('foot').firstElementChild.textContent=compact?pg:body+'   /   '+activeName();
 $('resetField').onclick=resetField;
 updateDiagram()
}
function draw(focus=false){
 sceneUpdate();hud.hidden=false;
 const prior=$('rows')?.scrollTop||0,same=hud.dataset.page===pg;
 hud.dataset.page=pg;
 renderStudio();
 if(pg==='About'){
 $('rows').innerHTML='<div class="about"><strong>CineCam V3</strong><br>GTA VI story mode.<br>VISE by letilav0 and contributors.<br>Independent fan project for single-player use.</div>';
 }else pages[pg].forEach((code,i)=>{
 const k=keyName(code),r=make('div','','item');let label=labels[k]||k;
 if(k==='Save to')label+=' '+activeName();
 if(['Rename','Delete'].includes(k))label+=' '+(user()?user().name:'preset (custom only)');
 const action=['>','!','@'].includes(code[0])||k==='Assign class';
 r.append(studioIcon(k),make(action?'button':'span',label,'rowLabel'));$('rows').append(r);
 if(code[0]===':'){r.append(make('span',info(k)));return}
 r.onfocusin=()=>{pointer=i;highlight(false)};
 r.onmouseenter=()=>{if(hud.querySelector('form')||capture)return;pointer=i;highlight(false)};
 r.onclick=e=>{if(hud.querySelector('form')||capture)return;pointer=i;highlight(false);hud.focus({preventScroll:true});if(e.target.tagName!=='INPUT')activate(code)};
 if(code[0]==='>')r.append(make('b','›'));
 else if(code[0]==='@')r.append(make('strong',state[k]+(k==='Aim key'&&!state['Aim intent key']?' (off)':'')));
 else if(code[0]==='!'){if(k.endsWith(' hex'))r.append(make('b','#'+state[colorKey(k)]))}
 else if(code[0]==='?')r.append(make('b','ⓘ'));
 else if(sliders[k]){
 let x=make('input'),y=make('output',format(k));x.type='range';[x.min,x.max,x.step]=sliders[k];if(k==='Height'&&state.Preset!==8){x.min=1.3;x.step=.1;}if(k==='Side'&&state.Side===-.2)x.step=.1;x.value=state[k];x.setAttribute('aria-label',k);
 const paint=()=>x.style.setProperty('--fill',100*(x.value-x.min)/(x.max-x.min)+'%');paint();x.oninput=()=>{paint();state[k]=['Side','Height'].includes(k)?Math.max(+x.min,Math.round(+x.value*2)/2):+x.value;x.value=state[k];paint();y.textContent=format(k);modified=true;persist();updateDiagram()};r.append(x,y)
 }else if(typeof state[k]==='boolean'){
 let t=make('button','','toggle');t.setAttribute('aria-label',k);t.setAttribute('aria-pressed',String(state[k]&&!(k==='Look around'&&isFlight())));t.disabled=k==='Look around'&&isFlight();r.append(make('strong',t.disabled||!state[k]?'Off':'On'),t)
 }else{
 const c=make('div','','cycle');if(['Mission','Waypoint'].includes(colorKey(k)))c.style.borderLeft='10px solid #'+state[colorKey(k)];
 for(const d of [-1,1]){let b=btn(d<0?'‹':'›',e=>{e.stopPropagation();pointer=i;change(k,d)});b.setAttribute('aria-label',(d<0?'Previous ':'Next ')+k);c.append(b);if(d===-1)c.append(make('span',value(k)))}r.append(c)
 }
 });
 if(same)$('rows').scrollTop=prior;else if(!state['Reduce motion'])motion.reveal($('rows'));
 highlight(true);
 if(focus)hud.focus({preventScroll:true})
}
function dispatch(k){
 if(capture){finishBind(k==='Escape'?'':k);return}
 last=k;
 if(k===state['Open menu'])return closed?go('Home'):closeHud();
 if(k===state['Toggle CineCam']){state['Camera enabled']=!state['Camera enabled'];persist();if(closed)sceneUpdate();else draw(true);return}
 if(closed)return;
 if(k==='Escape')return closeHud();
 if(k===state['Toggle Picture']){change('Picture enabled',1);return toast('Picture '+(state['Picture enabled']?'on':'off'))}
 if(k==='r'||k==='R')return resetField();
 if(k==='LB'||k==='RB')return switchPage(k==='LB'?-1:1);
 if(k===state['Override preset key'])return change('Override preset',1);
 if(k==='Backspace')return back();
 const rows=pages[pg],dir=['ArrowDown','ArrowRight'].includes(k)?1:-1;
 if(k==='ArrowUp'||k==='ArrowDown'){
 if(pointer===-1){if(dir>0)pointer=rows.findIndex(r=>r[0]!==':')}
 else if(dir<0&&pointer===rows.findIndex(r=>r[0]!==':'))pointer=-1;
 else do{pointer=(pointer+dir+rows.length)%rows.length}while(rows[pointer][0]===':');
 highlight(true)
 }else if(k==='ArrowLeft'||k==='ArrowRight'){
 if(pointer<0)switchPage(dir);
 else if(!/^[!@>?]/.test(rows[pointer]))change(rows[pointer],dir)
 }else if(k==='Enter')activate(rows[pointer])
}
$('stage').addEventListener('keydown',e=>{
 if(!capture&&e.target.closest('button')&&['Enter',' '].includes(e.key))return;
 if(e.target.closest('form')||e.key==='Tab'||e.metaKey||e.ctrlKey||e.altKey)return;
 if(!capture&&![state['Open menu'],state['Toggle CineCam'],state['Override preset key'],state['Toggle Picture'],'r','R','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Backspace','Escape','Enter'].includes(e.key))return;
 if(closed&&e.key==='Enter')return;e.preventDefault();if(!e.repeat||e.key.startsWith('Arrow'))dispatch(e.key)
});
$('stage').oncontextmenu=e=>{e.preventDefault();if(!capture&&!closed)back()};
$('stage').addEventListener('mousedown',e=>{if(capture){e.preventDefault();finishBind(['Left Mouse','Middle Mouse','Right Mouse'][e.button]||'Mouse '+e.button)}},true);
$('reopen').onclick=()=>go('Home');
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
 else dispatch(({A:'Enter',B:'Backspace',X:'r',DPAD_UP:'ArrowUp',DPAD_DOWN:'ArrowDown',DPAD_LEFT:'ArrowLeft',DPAD_RIGHT:'ArrowRight'})[k]||k)
}
requestAnimationFrame(poll);


followTheme(name=>{if(name!==state["Overlay theme"]){state["Overlay theme"]=name;if(closed)sceneUpdate();else draw()}});watchSeason(name=>{state['Overlay theme']=name;if(closed)sceneUpdate();else draw()});snowfall();
