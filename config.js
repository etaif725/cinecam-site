const releaseURL = "https://github.com/etaif725/CineCam/releases/latest";
const shots = [
 {title:"Chopper chase",text:"Your view stays between 85 and 115 ft in the open. A building on the right cuts to the left side. In a crash the heli stays put, zooms in and the game runs in slow motion."},
 {title:"Flying drone",text:"Both drone modes fly under the deck. They stay low through closely spaced spans and rise gently once the road opens up."},
 {title:"Vehicle framing",text:"Choose a view for each of 21 vehicle classes under Presets → Assign class. For the game’s own movement with your camera position and lens, try More → Camera extras → Framing only."},
 {title:"Burnout & 360°",text:"Choose Close, Mid or Far for each vehicle family. The 360° shot follows your choice, and the tire view pulls back for a longer or wider body."},
 {title:"3D navigation",text:"Look for glowing turn arrows at street level. Buildings hide the arrows when they block your view."}
];
shots.push(
{title:"Water routes",text:"Follow the band just above the water. Motorboats, speedboats and jet skis start on Rider close. Yachts and work boats keep your chosen view. Speed effects stay off on water."},
{title:"Nitro",text:"The lens punches wide, overshoots and settles. The camera kicks back as white lines race to the edges and 3D wind streaks pass the car. Adjust rumble and each effect separately, or scale the whole set from 0 to 2×."},
{title:"Drift cam",text:"See the side of the car as the camera follows your direction of travel. Drift freedom sets how much of the slide you see. The view eases back when you straighten out. Available on cars, bikes and quads."},
{title:"Mod shops",text:"The game keeps the camera through the paint preview and the exit shot. CineCam returns once the shop is done."});
shots[3].text="Hold gas and brake for half a second to drop beside the tire. The camera eases back when you release. Auto chooses Close for cars, Mid for SUVs, vans and pickups, and Far for trucks and buses. Override each family under More.";
const presets=[
 [
  "Cinematic chase",
  25.0,
  6.0,
  50,
  1.5,
  "Stay centered through bends. Braking and passing traffic leave the zoom alone. At speed the view drops closer to the road. Nitro still kicks it back."
 ],
 [
  "Coil V15",
  30.0,
  18.0,
  62,
  0.7,
  "Look over the cars ahead at a busy junction. You can see the next lane opening before you change lanes."
 ],
 [
  "Street chase",
  13.0,
  6.0,
  80,
  1.0,
  "Stay close to the rear bumper with a wide view of the lanes beside you. Road markings rush past at the edges."
 ],
 [
  "Rider close",
  9.0,
  4.0,
  45,
  1.0,
  "Look just over the rider’s shoulder, slightly left of center. On a speedboat or jet ski you’ll sit just behind the stern."
 ],
 [
  "Rider far",
  18.0,
  4.5,
  55,
  1.0,
  "Keep both wheels and the road in sight. The level camera follows your path as the bike leans. This is the default for motorcycles, petrol scooters and bicycles."
 ],
 [
  "Scooter",
  7.0,
  5.0,
  62,
  1.0,
  "Ride at helmet height with most of the deck in view. This is the starting shot on the Shift-E FAN-E and Maibatsu Boomazoom."
 ],
 [
  "Flying drone",
  21.0,
  8.0,
  64,
  0.45,
  "Hold a level view above the roof. Speed controls auto-zoom, so steering alone won’t change the lens. The drone ducks under low bridges."
 ],
 [
  "Dynamic drone",
  21.0,
  8.0,
  64,
  0.45,
  "Bank through bends and swing wide in a slide. The drone glides in and out on long straights without the extra vertical bob. Slow down in traffic for a closer shot."
 ],
 [
  "Chopper chase",
  52.0,
  100.0,
  62,
  0.4,
  "Watch the chase from about 100 ft up, on the right of the car. A building on that side cuts to the left. In a crash the heli zooms in with a slight tilt, in slow motion. Free look is off."
 ],
 [
  "Low and tight",
  15.0,
  5.0,
  75,
  1.0,
  "Get right down behind the bumper. The camera responds quickly when you turn, so you can see exactly where the rear of the car goes."
 ]
];
const guides=[
 {
  "title": "Look around",
  "text": "Move the right stick or the mouse. The shot follows the game camera. Set the game's Vehicle camera auto-center to Off for mouse look. Flying drone, Dynamic drone and Chopper chase keep CineCam's own shot."
 },
 {
  "title": "Reverse flip",
  "text": "Chase, rider, scooter and saved presets keep CineCam in reverse. With a controller, Reverse flip swings that shot to the front. A mouse keeps its own angle. Flying drone, Dynamic drone and Chopper chase keep their own shot."
 },
 {
  "title": "Look behind",
  "text": "Hold RS or your look-behind key for an instant rear view, forward or backward. The lens settings stay put. Release to return to the angle you had."
 },
 {
  "title": "Crests and hills",
  "text": "Keep your chosen pitch on climbs. A low view lifts on steep descents so you can see over the roof."
 },
 {
  "title": "Camera clearance",
  "text": "Walls, low ceilings and hulls bring the shot closer. With no room behind, the camera rises over the vehicle. Passing traffic and near misses leave the framing alone."
 },
 {
  "title": "Steady tracking",
  "text": "The camera stays steady through hard corners. Two-wheelers lean inside the shot. The vehicle keeps its detailed model and the road around it stays in focus."
 },
 {
  "title": "Turn markers",
  "text": "One to four pairs pulse over the next corner. U-turns curve back. Arrows stay anchored above traffic, lower under bridges and skip turns with too little clearance."
 },
 {
  "title": "Route colors",
  "text": "Missions use pink and personal waypoints use light blue. Your waypoint takes priority. Passing vehicles cover the band. Choose a preset, RGB values or a hex code."
 },
 {
  "title": "Final approach",
  "text": "Both guides fade toward red in the last 80 m. Each turn appears once and fades before you turn. Set the approach, fade and hide distances. Guidance clears on arrival."
 },
 {
  "title": "Speed and rumble",
  "text": "Cinematic chase holds its zoom through gear changes. Speed FOV adjusts the wider view on other chase presets. Nitro has its own kick and rumble."
 },
 {
  "title": "360° camera",
  "text": "A full spin lifts the camera to a diagonal on the side of your slide. It aims at the center and uses your burnout zoom family. Both Flying drone modes keep their flight path."
 },
 {
  "title": "Drunk cam",
  "text": "Adjust tilt and sway on cars and bikes. Intensity runs from 0.1× to 2× and speed from 0.3× to 2×. Both start at 0.5×. Switch it off under More → Camera extras."
 },
 {
  "title": "Drive-by handoff",
  "text": "Aim from the driver’s seat to use the game’s drive-by view. In a story mission, CineCam waits for five quiet seconds after combat before coming back."
 },
 {
  "title": "Phone and cutscenes",
  "text": "Opening the phone in the car switches to first person. A text alert or a connected call keeps your chase view. The game handles cutscenes and stunt jumps."
 },
 {
  "title": "Focus and quick navigation",
  "text": "Click both sticks for Focus. The game gets the right stick immediately. When slow motion ends, let go of the stick to glide back from your last angle. Hold D-pad Down to check markers."
 },
 {
  "title": "Loadout",
  "text": "Hold LB, L1 or Tab to open the loadout with the game camera. A tap still holsters."
 },
 {
  "title": "VISE and hotkeys",
  "text": "Press F4 or Insert and open Extensions & Custom Menus. Use the Camera page to assign the current class or restore a built-in preset. Rebind F2, F3 and Home under More → Hotkeys."
 },
 {
  "title": "Ten custom slots",
  "text": "Save over a built-in preset for every class that uses it, or choose Save as new preset for a separate copy. Save settings also remembers class assignments."
 }
];