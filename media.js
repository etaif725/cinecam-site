// Keys match the concept art in media/v3. The camera guide shares the same files.
const cameraArt=['cinematic-chase','coil-v15-avenue','street-chase','rider-close','wetlands-rider-far','beach-scooter','flying-drone','dynamic-drone','chopper-chase','vanilla-close','vanilla-normal','vanilla-far'];
const sceneGroups={
 'Driving':[
  ['junction-indicator','GPS turn signals','The car signals before a junction. Approach faster and it signals farther back. A manual signal takes priority.'],
  ['reverse-into-gap','Find parking','On supported builds, drive past parked cars below 15 mph. Check the gap beside the white chevron, stop and choose Reverse park or Park forward.'],
  ['arrival-hazards','Arrival hazards','Stop near the pin. Your hazards can keep flashing after you get out. Pull away to clear them.'],
  ['cutaway','Cinematic cutaways','On clear roads, Cinematic chase can cut to a side shot or look back from ahead. Brake or look around to return to chase.'],
  ['studio-keyart','Studio','Open F2 to change your camera or your dashboard. Choose a layout under Settings → Display.'],
  ['free-look','Look around','Use the right stick or mouse to hold a side view. For mouse input, choose MKB under Settings → Input.'],
  ['passenger','Passenger camera','Enable the passenger camera to follow the car from outside when someone else drives.']
 ],
 'Picture':[
  ['picture-original','Original','Start with the game’s colors. Press End to compare your adjustments against the original scene.'],
  ['picture-vanilla-enhanced','Vanilla Enhanced','Warm up the light and bring out a little more color. The dashboard keeps its own colors.'],
  ['picture-filmmaker','Filmmaker Mode','Reduce motion blur, darkened corners and color fringing on supported builds.'],
  ['picture-sunset','Color & light','Adjust the warmth of a sunset or recover detail in bright skies. Save your version in the Picture library.'],
  ['picture-night-drive','Night drive','Bring out detail in dark streets. Picture works on foot too.']
 ],
 'Effects':[
  ['neon-drift','Neon trails','Choose Neon under Camera → Effects → Drift cam. Raise Effects strength above zero. You can leave the drift camera off.'],
  ['ember-drift','Ember trails','Trace a slide with warm streaks behind the rear tires. Turn trails off to keep just the smoke.'],
  ['front-wheel-burnout','Front-wheel drive','A front-wheel-drive burnout puts smoke at the front tires. Choose Mist for a lighter cloud.'],
  ['rear-wheel-burnout','Rear-wheel drive','Choose Dense for a thicker cloud behind the rear wheels. Raise Color mix to see your chosen colors.'],
  ['dockside-handbrake','Handbrake slide','Pull the handbrake into a slide to send smoke off the rear tires, even on a front-wheel-drive car.'],
  ['awd','All-wheel drive','All four tires can smoke in an all-wheel-drive burnout. Pick separate colors for the left and right sides.'],
  ['nitro-pull','Nitro pull','The car jumps ahead and the camera catches up. Switch off Camera kick to keep your distance and the streaks.'],
  ['crash-slowmo','Crash slow-mo','A hard impact can slow the shot for up to one second by default. Switch it off under Camera → Effects → Crash slow-mo.']
 ],
 'Vehicles':[
  ['suv-bridge-clearance','Bridge clearance','The camera ducks under the deck and eases back to the height you picked once the roof clears.'],
  ['vanilla-garage-exit','Garage exit','The game keeps the view through the shop preview. CineCam returns when the exit shot ends.'],
  ['speedboat-keys','Speedboats','Rider close puts you near the stern. Choose the Marine kit to read your speed in knots.'],
  ['handoff','Stunt jumps','The game takes over the shot during a stunt jump. CineCam waits for the landing.'],
  ['watercraft','Water routes','Follow your waypoint across the water. Turn the view around the craft without an extra dip on each wave.'],
  ['aviation','Aviation HUD','Aircraft have their own instruments. The HUD can stay up even when the game controls the camera.']
 ]
};
const scenes=Object.values(sceneGroups).flat();
const files=[...cameraArt,...scenes.map(([key])=>key)];
const angles=cameraArt.map((_,i)=>i);
