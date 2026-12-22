const files=["rider-close","rider-far","scooter","jet-ski","cinematic-chase","street-chase","arcade-racer","low-tight","coil-v15","high-drone","flying-drone","chopper-chase","reverse-flip","orbit","crest","clearance","road-line","mission-turn","spin-360","drunk-cam","phone","focus","drive-by","vehicle-preview","burnout","water-route","nitro","drift","shop","waypoint","framing","searchlight","bridge","flying-drone-dynamic"];
const angles=[4,8,5,0,1,2,10,33,11,7];

// Enter filenames relative to media/ below. Blank entries keep the original art.
// Used in the camera guide, gallery cards and expanded viewer. The hero keeps its PNGs.
// Legacy art keys arcade-racer, high-drone and searchlight illustrate override, side and chopper altitude.
const replacements = {
  "rider-close": "",
  "rider-far": "",
  "scooter": "",
  "jet-ski": "",
  "cinematic-chase": "",
  "street-chase": "",
  "arcade-racer": "",
  "low-tight": "",
  "coil-v15": "",
  "high-drone": "",
  "flying-drone": "",
  "chopper-chase": "",
  "reverse-flip": "",
  "orbit": "",
  "crest": "",
  "clearance": "",
  "road-line": "",
  "mission-turn": "",
  "spin-360": "",
  "drunk-cam": "",
  "phone": "",
  "focus": "",
  "drive-by": "",
  "vehicle-preview": "",
  "burnout": "",
  "water-route": "",
  "nitro": "",
  "drift": "",
  "shop": "",
  "waypoint": "",
  "framing": "",
  "searchlight": "",
  "bridge": "",
  "flying-drone-dynamic": ""
};
// Optional camera guide overrides by key, for example {"scooter":"scooter-long.webm"}.
// Camera guide only. The gallery keeps its stills. A click on the play button starts the file.
const demoFiles = {
  "street-chase": "street_chase_demo.mp4",
  "rider-far": "rider-far-demo.mp4",
  "chopper-chase": "chopper-view-demo.mp4"
};
// Two cuts for one preset. The first still shows until Play.
const demoSets = {
  "rider-close": [["Bike", "rider-close-demo.mp4"], ["Boat", "boat-view-demo.mp4"]],
  "flying-drone-dynamic": [["Car", "drone-dynamic-car-demo.mp4"], ["Bike", "drone-dynamic-motorcycle-demo.mp4"]]
};
const trailerFile = ""; // Optional MP4 or WebM
