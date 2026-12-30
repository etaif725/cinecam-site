const optionsData = [
  {
    "category": "Camera",
    "name": "CineCam",
    "label": "On",
    "range": "On / Off",
    "help": "Turn CineCam on or off while you’re driving."
  },
  {
    "category": "Camera",
    "name": "Mode",
    "label": "Auto",
    "range": "Hotkey / Auto",
    "help": "F3 to switch, or on every time you get in."
  },
  {
    "category": "Camera",
    "name": "Off in garages and shops",
    "label": "On",
    "range": "On / Off",
    "help": "On shuts CineCam off completely in garages, car shops and mod shops."
  },
  {
    "category": "Camera",
    "name": "Override preset",
    "label": "Off",
    "range": "On / Off",
    "help": "Press Home to use one preset across supported vehicles. Press again to restore your class choices."
  },
  {
    "category": "Camera",
    "name": "Forced preset",
    "label": "The preset on screen at the first press",
    "range": "Any built-in or custom preset",
    "help": "What the override loads. Lives on Presets"
  },
  {
    "category": "Camera",
    "name": "Preset",
    "label": "Vanilla close",
    "range": "12 built-in, 10 of your own",
    "help": "Choose a view for the vehicle you’re in. CineCam remembers that choice for its class."
  },
  {
    "category": "Camera",
    "name": "Assign class",
    "label": "Class default",
    "range": "21 vehicle classes",
    "help": "Open Presets → Actions. Select a class and confirm to assign the current preset."
  },
  {
    "category": "Camera",
    "name": "Framing only",
    "label": "Off",
    "range": "On / Off",
    "help": "Camera → Framing. Adjust distance and field of view. The game handles height and angles. Picture and camera effects pause."
  },
  {
    "category": "Camera",
    "name": "Save to",
    "label": "Current preset",
    "range": "Built-in or custom",
    "help": "Save changes for every class that uses this preset. Restore factory values resets a built-in. Save as new preset makes a separate copy."
  },
  {
    "category": "Studio",
    "name": "Overlay theme",
    "label": "Seasonal",
    "range": "Classic / Christmas / New Year",
    "help": "Pick your theme independently of layout under Settings → Display."
  },
  {
    "category": "Camera",
    "name": "Distance",
    "label": "17 ft",
    "range": "4 to 66 ft",
    "help": "How far behind the car"
  },
  {
    "category": "Camera",
    "name": "Height",
    "label": "6 ft",
    "range": "about 1.3 to 30 ft, in 0.5 ft steps",
    "help": "How high above the car. Rider looks can sit down at the bars. Chopper chase uses 85 to 115 ft, default 100 ft."
  },
  {
    "category": "Camera",
    "name": "Side",
    "label": "0 ft",
    "range": "7 ft left to 7 ft right, in 0.5 ft steps",
    "help": "Shifts the camera left or right of the ride."
  },
  {
    "category": "Camera",
    "name": "Pitch",
    "label": "-12 deg",
    "range": "-45 to 18 deg",
    "help": "How steeply it looks down. Positive pitch looks up from a low shot"
  },
  {
    "category": "Camera",
    "name": "Field of view",
    "label": "50 deg",
    "range": "40 to 90 deg",
    "help": "Lens width"
  },
  {
    "category": "Camera",
    "name": "Drone auto-zoom",
    "label": "On",
    "range": "On / Off",
    "help": "Both drones adjust zoom with speed. Only Dynamic drone reacts to turns."
  },
  {
    "category": "Camera",
    "name": "Drone zoom in",
    "label": "48 deg",
    "range": "40 to 90 deg",
    "help": "Tightest lens the drone may use. Lower FOV is more zoomed in"
  },
  {
    "category": "Camera",
    "name": "Drone zoom out",
    "label": "82 deg",
    "range": "40 to 90 deg",
    "help": "Widest lens the drone may use. Higher FOV is more zoomed out"
  },
  {
    "category": "Camera",
    "name": "Smoothing",
    "label": "6",
    "range": "1 to 12",
    "help": "How quickly it swings with the car. Higher is snappier"
  },
  {
    "category": "Camera",
    "name": "Reverse flip",
    "label": "On",
    "range": "On / Off",
    "help": "With a controller, backing up swings the chase shot to the front. A mouse keeps its own angle"
  },
  {
    "category": "Studio",
    "name": "Language",
    "label": "English",
    "range": "14 languages",
    "help": "Setup installs English plus your choice. Hebrew, Arabic, Persian and Urdu use mirrored layouts."
  },
  {
    "category": "Camera",
    "name": "Input mode",
    "label": "Controller",
    "range": "Controller / MKB",
    "help": "Settings → Input. Controller looks with the right stick. MKB looks with the mouse and sets Auto-center to Off. Set the game's Vehicle camera auto-center to Off as well"
  },
  {
    "category": "Camera",
    "name": "Look around",
    "label": "On",
    "range": "On / Off",
    "help": "The shot follows the gameplay camera. Mouse and stick look stay with the game. Flying drone, Dynamic drone and Chopper chase keep CineCam's own shot"
  },
  {
    "category": "Camera",
    "name": "Auto-center",
    "label": "Console",
    "range": "Console / Off / 1.5 s",
    "help": "Match the game's Vehicle camera auto-center. Console is vanilla. Off keeps the look. 1.5 s waits 1.5 seconds after you let go. MKB sets this to Off"
  },
  {
    "category": "Camera",
    "name": "Close / Mid / Far family zoom",
    "label": "Close / Mid / Far",
    "range": "Close / Mid / Far",
    "help": "Auto still puts each vehicle on the right family. Those choices save with user settings"
  },
  {
    "category": "Camera",
    "name": "Camera collision",
    "label": "On",
    "range": "On / Off",
    "help": "Keeps the camera out of walls, hulls and low ceilings, with your car in the shot. Passing cars, trees, near misses and car-to-car hits do not pull it in or pop the model. It rises over the car when there's no room behind. At high speed those moves ease in more slowly"
  },
  {
    "category": "Camera",
    "name": "Drunk cam",
    "label": "On",
    "range": "On / Off",
    "help": "The woozy sway, cars and bikes only"
  },
  {
    "category": "Camera",
    "name": "Intensity",
    "label": "0.5x",
    "range": "0.1 to 2.0x",
    "help": "How hard it sways"
  },
  {
    "category": "Camera",
    "name": "Sway speed",
    "label": "0.5x",
    "range": "0.3 to 2.0x",
    "help": "How fast it drifts"
  },
  {
    "category": "Effects",
    "name": "Effects strength",
    "label": "0x",
    "range": "0 to 2.0x",
    "help": "Scale motion effects for the current preset. Crash slow-mo has its own switch."
  },
  {
    "category": "Effects",
    "name": "Speed FOV",
    "label": "+6 deg",
    "range": "Off to +15 deg",
    "help": "How much the view widens at speed. Cinematic chase keeps a steady field of view during normal driving."
  },
  {
    "category": "Effects",
    "name": "Speed rumble",
    "label": "On",
    "range": "On / Off",
    "help": "A light, fast rumble at top speed"
  },
  {
    "category": "Effects",
    "name": "Nitro effects",
    "label": "On",
    "range": "On / Off",
    "help": "Everything below, while nitro fires"
  },
  {
    "category": "Effects",
    "name": "FOV punch",
    "label": "+3 deg",
    "range": "Off to +25 deg",
    "help": "The most nitro widens the lens, at the peak of the punch, on any preset. It overshoots, then settles a little narrower"
  },
  {
    "category": "Effects",
    "name": "Camera kick",
    "label": "On",
    "range": "On / Off",
    "help": "The camera drops back and down as the car pulls away"
  },
  {
    "category": "Effects",
    "name": "Rumble",
    "label": "On",
    "range": "On / Off",
    "help": "A strong shake while boosting"
  },
  {
    "category": "Effects",
    "name": "Edge streaks",
    "label": "On",
    "range": "On / Off",
    "help": "White speed lines racing off the screen edges"
  },
  {
    "category": "Effects",
    "name": "3D wind streaks",
    "label": "On",
    "range": "On / Off",
    "help": "Wind streaks in the world, rushing past the car"
  },
  {
    "category": "Effects",
    "name": "Drift cam",
    "label": "On",
    "range": "On / Off",
    "help": "Follows the slide so you see the side of the car"
  },
  {
    "category": "Effects",
    "name": "Drift freedom",
    "label": "0%",
    "range": "0 to 100%",
    "help": "How much of the slide shows. Saved with presets"
  },
  {
    "category": "Navigation",
    "name": "Turn arrows",
    "label": "On",
    "range": "On / Off",
    "help": "The neon chevrons at your next turn"
  },
  {
    "category": "Navigation",
    "name": "Road line",
    "label": "On",
    "range": "On / Off",
    "help": "Your route laid on the road"
  },
  {
    "category": "Navigation",
    "name": "Mission color",
    "label": "Barbie Pink",
    "range": "Presets or any RGB",
    "help": "Color on mission routes"
  },
  {
    "category": "Navigation",
    "name": "Waypoint color",
    "label": "Light Blue",
    "range": "Presets or any RGB",
    "help": "Color for your own waypoint"
  },
  {
    "category": "Navigation",
    "name": "Brightness",
    "label": "72%",
    "range": "20 to 100%",
    "help": "How bright the chevrons glow"
  },
  {
    "category": "Navigation",
    "name": "Arrows",
    "label": "2",
    "range": "1 to 4",
    "help": "How many arrows in the row. Each arrow is two nested chevrons"
  },
  {
    "category": "Navigation",
    "name": "Glow",
    "label": "1.0",
    "range": "0 to 2",
    "help": "The neon light running along them. 0 turns it off"
  },
  {
    "category": "Navigation",
    "name": "Road opacity",
    "label": "100%",
    "range": "30 to 100%",
    "help": "How solid the road band is. Below 100% the game dithers it"
  },
  {
    "category": "Navigation",
    "name": "Appear within",
    "label": "591 ft",
    "range": "98 to 1640 ft",
    "help": "How far ahead the arrows start to show, in full with the animated glow. The road band reaches this far too, up to 315 ft"
  },
  {
    "category": "Navigation",
    "name": "Fade length",
    "label": "98 ft",
    "range": "10 to 394 ft",
    "help": "How gradually they fade out on approach"
  },
  {
    "category": "Navigation",
    "name": "Hide closer than",
    "label": "49 ft",
    "range": "Off to 197 ft",
    "help": "Where they're gone before the turn. They stay full until close, then fade"
  },
  {
    "category": "Combat and hotkeys",
    "name": "Hand off camera on aim",
    "label": "On",
    "range": "On / Off",
    "help": "Switch to the game's drive-by view while you shoot"
  },
  {
    "category": "Combat and hotkeys",
    "name": "Hide arrows in combat",
    "label": "On",
    "range": "On / Off",
    "help": "Fade the arrows while you shoot"
  },
  {
    "category": "Combat and hotkeys",
    "name": "Blend duration",
    "label": "0.6 s",
    "range": "0.3 to 1.5 s",
    "help": "How long the camera glide takes"
  },
  {
    "category": "Combat and hotkeys",
    "name": "Return delay",
    "label": "0.8 s",
    "range": "0.3 to 3 s",
    "help": "How long after the last shot CineCam comes back"
  },
  {
    "category": "Combat and hotkeys",
    "name": "Aim intent key",
    "label": "Right Mouse",
    "range": "Any key, or off",
    "help": "Starts the handoff the moment you aim"
  },
  {
    "category": "Studio",
    "name": "Units",
    "label": "Auto",
    "range": "Auto / Imperial / Metric",
    "help": "Auto uses Imperial for English and Metric for other languages."
  },
  {
    "category": "Combat and hotkeys",
    "name": "Open menu",
    "label": "F2",
    "range": "Any key",
    "help": ""
  },
  {
    "category": "Combat and hotkeys",
    "name": "Toggle CineCam",
    "label": "F3",
    "range": "Any key",
    "help": ""
  },
  {
    "category": "Debug",
    "name": "Bug report",
    "label": "Not recording",
    "range": "Idle until you record",
    "help": "Settings → Help → Bug report. Nothing is collected until you press Record session."
  },
  {
    "category": "Debug",
    "name": "Record session",
    "label": "Start",
    "range": "Local recording only",
    "help": "Starts recording this ride. Nothing is sent until you press Send report."
  },
  {
    "category": "Debug",
    "name": "Stop recording",
    "label": "Stop",
    "range": "Local save only",
    "help": "Stops recording when you have the moment. Nothing is sent yet."
  },
  {
    "category": "Debug",
    "name": "Send report",
    "label": "Send",
    "range": "Sends from the menu",
    "help": "Sends the stopped recording. You can stay in the game."
  },
  {
    "category": "Studio",
    "name": "Layout",
    "label": "Sidepanel",
    "range": "Sidepanel / Blueprint / Compact",
    "help": "Settings → Display. Switch between inline help, a larger camera diagram and a small corner menu."
  },
  {
    "category": "Navigation",
    "name": "Auto turn signals",
    "label": "On",
    "range": "On / Off",
    "help": "The vehicle signals before GPS turns. A manual signal takes priority, even with CineCam’s camera off."
  },
  {
    "category": "Navigation",
    "name": "Hazards on arrival",
    "label": "On",
    "range": "On / Off",
    "help": "Stop near the pin to flash the hazards. They clear when you drive away."
  },
  {
    "category": "HUD Studio",
    "name": "Vehicle HUD",
    "label": "On",
    "range": "On / Off",
    "help": "Show the dash for supported drivers. Cutscenes and shops hide it."
  },
  {
    "category": "HUD Studio",
    "name": "HUD kit",
    "label": "By vehicle",
    "range": "9 kits + 10 custom slots",
    "help": "Move and resize dials in Manage presets → Edit preset. Use Override HUD to share one dash across cars."
  },
  {
    "category": "Picture",
    "name": "Picture look",
    "label": "Original",
    "range": "8 looks + 10 custom slots",
    "help": "Choose a look for driving or walking. Press End to toggle Picture without losing adjustments."
  },
  {
    "category": "Picture",
    "name": "Show original",
    "label": "Off",
    "range": "On / Off",
    "help": "Compare the same scene against the game’s colors."
  },
  {
    "category": "Picture",
    "name": "Filmmaker Mode",
    "label": "Off",
    "range": "On / Off",
    "help": "Reduce motion blur, vignette and color fringing where supported."
  },
  {
    "category": "Auto Drive",
    "name": "Speed profile",
    "label": "Hurry",
    "range": "Sloth / Chill / Standard / Hurry / Mad Max",
    "help": "Supported builds only. Set a waypoint in a road car. With Studio closed, steer or use either pedal to take over."
  },
  {
    "category": "Auto Drive",
    "name": "Stop at destination",
    "label": "On",
    "range": "On / Off",
    "help": "Look for parking near the pin. Switch off to take over on approach."
  },
  {
    "category": "Auto Drive",
    "name": "Find parking",
    "label": "Manual",
    "range": "Reverse park / Park forward",
    "help": "Drive past parked cars below 15 mph. Stop beside a marked gap and check it yourself."
  },
  {
    "category": "Effects",
    "name": "Tire smoke",
    "label": "Off",
    "range": "Off / Mist / Dense",
    "help": "Follow the driven wheels in a burnout or the rear tires in a handbrake slide."
  },
  {
    "category": "Effects",
    "name": "Color mix",
    "label": "0%",
    "range": "0 to 100%",
    "help": "Raise the mix above zero for colored smoke. At zero, smoke stays white."
  },
  {
    "category": "Effects",
    "name": "Drift trails",
    "label": "Off",
    "range": "Off / Neon / Ember",
    "help": "Trails need Effects strength above zero. Smoke works at zero."
  },
  {
    "category": "Effects",
    "name": "Crash slow-mo",
    "label": "On",
    "range": "On / Off",
    "help": "Slow a hard impact by 65% for up to one second by default. This switch works across presets."
  }
];
