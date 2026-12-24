const releaseURL = "https://github.com/etaif725/CineCam/releases/latest";
const shots = [
 {title:"Chopper chase",text:"Your view stays between 85 and 115 ft in the open. A building on the right cuts to the left side. In a crash the heli stays put, zooms in and the game runs in slow motion."},
 {title:"Flying drone",text:"Both drone modes fly under the deck. They stay low through closely spaced spans and rise gently once the road opens up."},
 {title:"Vehicle framing",text:"Keep your favorite preset as you switch cars. CineCam adjusts the framing to fit each measured body. Motorcycles start on Rider far. Use Pin this vehicle to correct a missed body type."},
 {title:"Burnout & 360°",text:"Choose Close, Mid or Far for each vehicle family. The 360° shot follows your choice, and the tire view pulls back for a longer or wider body."},
 {title:"3D navigation",text:"Look for glowing turn arrows at street level. Buildings hide the arrows when they block your view."}
];
shots.push(
{title:"Water routes",text:"Follow the band just above the water. Motorboats, speedboats and jet skis start on Rider close. Yachts and work boats keep your chosen view. Speed effects stay off on water."},
{title:"Nitro",text:"The lens punches wide, overshoots and settles. The camera kicks back as white lines race to the edges and 3D wind streaks pass the car. Adjust rumble and each effect separately, or scale the whole set from 0 to 2×."},
{title:"Drift cam",text:"See the side of the car as the camera follows your direction of travel. Drift freedom sets how much of the slide you see. The view eases back when you straighten out. Available on cars, bikes and quads."},
{title:"Mod shops",text:"Pull into a shop to use the game camera and menus. Your view, route and speed effects return when you drive out."});
shots[3].text="Hold gas and brake for half a second to drop beside the tire. The camera eases back when you release. Auto chooses Close for cars, Mid for SUVs, vans and pickups, and Far for trucks and buses. Override each family under More.";
const presets=[
 [
  "Cinematic chase",
  25.0,
  6.0,
  50,
  1.5,
  "Start here for a low chase that moves like a camera car. A launch drops the lens back. A corner turns the lens toward the exit and banks the horizon."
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
  "Follow just above the roof and look through corners. The drone dips under bridges without changing its lens or pulling right up to the car. Free look is off."
 ],
 [
  "Dynamic drone",
  21.0,
  8.0,
  64,
  0.45,
  "Start close in traffic. Hold over 54 mph for about 2.5 seconds and the view rises, pulls back and widens. On a bike it blends the two Rider views with a higher angle. Free look is off."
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
  "text": "The camera follows the grade on long climbs. As the slope eases it rises to show the road beyond the crest."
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
  "text": "At speed the lens widens by 6° by default, adjustable up to 15°. A light rumble builds. Nitro has a separate punch and shake. There is no added scenery warp or blur."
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
  "text": "Opening your phone restores the game view. Cutscenes and mission shots clear the camera, guidance and effects on the first frame. CineCam returns about a second after the scene ends."
 },
 {
  "title": "Focus and quick navigation",
  "text": "Click both sticks for Focus or a highlight. The CineCam shot stays at the same angle, distance and lens. Hold D-pad Down to check markers, and the game camera takes over for that."
 },
 {
  "title": "Loadout",
  "text": "Hold LB, L1 or Tab to open the loadout with the game camera. A tap still holsters."
 },
 {
  "title": "VISE and hotkeys",
  "text": "Press F4 or Insert and open Extensions & Custom Menus. Adjust camera, effects, arrows, combat or saved settings. Rebind F2, F3, Home, Share and aim under More → Hotkeys."
 },
 {
  "title": "Ten custom slots",
  "text": "Save preset stores your framing, effects, combat and setup rows. Rename, overwrite or delete a slot. Save settings pins your startup view, input, auto-center, theme and family zooms. Resetting to Cinematic chase keeps custom presets."
 }
];