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
    "help": "F3 to switch, or on every time you get in. Lives on More \u2192 Camera extras"
  },
  {
    "category": "Camera",
    "name": "Off in garages and shops",
    "label": "On",
    "range": "On / Off",
    "help": "On shuts CineCam off completely in garages, car shops and mod shops. Lives on More \u2192 Camera extras"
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
    "label": "Cinematic chase",
    "range": "10 built-in, 10 of your own",
    "help": "Choose a view for the vehicle you’re in. CineCam remembers that choice for its class."
  },
  {
    "category": "Camera",
    "name": "Assign class",
    "label": "Class default",
    "range": "21 vehicle classes",
    "help": "Open Presets. Pick a class with Left or Right and confirm to assign the current preset. Clear class assignment resets that class."
  },
  {
    "category": "Camera",
    "name": "Framing only",
    "label": "Off",
    "range": "On / Off",
    "help": "Under More → Camera extras, keep distance, height, pitch and field of view. Let the game handle look and terrain."
  },
  {
    "category": "Camera",
    "name": "Save to",
    "label": "Current preset",
    "range": "Built-in or custom",
    "help": "Save changes for every class that uses this preset. Restore factory values resets a built-in. Save as new preset makes a separate copy."
  },
  {
    "category": "Camera",
    "name": "Overlay theme",
    "label": "Christmas",
    "range": "Christmas / New Year 2027 / CineCam",
    "help": "More switches the menu art and colors"
  },
  {
    "category": "Camera",
    "name": "Distance",
    "label": "25 ft",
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
    "label": "-6 deg",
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
    "help": "More → Camera extras. Both drones adjust zoom with speed. Only Dynamic drone reacts to turns."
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
    "label": "2.5",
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
    "category": "Camera",
    "name": "Language",
    "label": "English",
    "range": "English / Español / Русский / Українська / Français / Deutsch / Português",
    "help": "Lives on More. Changes the F2 menu text. Names you typed yourself stay as saved"
  },
  {
    "category": "Camera",
    "name": "Input mode",
    "label": "Controller",
    "range": "Controller / MKB",
    "help": "Lives on More \u2192 Input. Controller looks with the right stick. MKB looks with the mouse and sets Auto-center to Off. Set the game's Vehicle camera auto-center to Off as well"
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
    "help": "Auto still puts each vehicle on the right family. More can change the shot for one family. Those choices save with user settings"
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
    "label": "1.5x",
    "range": "0 to 2.0x",
    "help": "Adjust speed and nitro effects. Set this to zero on Cinematic chase to disable the free-roam crash shot."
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
    "label": "85%",
    "range": "0 to 100%",
    "help": "How much of the slide shows. Saved with presets"
  },
  {
    "category": "Arrows",
    "name": "Turn arrows",
    "label": "Off",
    "range": "On / Off",
    "help": "The neon chevrons at your next turn"
  },
  {
    "category": "Arrows",
    "name": "Road band",
    "label": "On",
    "range": "On / Off",
    "help": "Your route laid on the road"
  },
  {
    "category": "Arrows",
    "name": "Mission color",
    "label": "Barbie Pink",
    "range": "Presets or any RGB",
    "help": "Color on mission routes"
  },
  {
    "category": "Arrows",
    "name": "Waypoint color",
    "label": "Light Blue",
    "range": "Presets or any RGB",
    "help": "Color for your own waypoint"
  },
  {
    "category": "Arrows",
    "name": "Brightness",
    "label": "72%",
    "range": "20 to 100%",
    "help": "How bright the chevrons glow"
  },
  {
    "category": "Arrows",
    "name": "Arrows",
    "label": "2",
    "range": "1 to 4",
    "help": "How many arrows in the row. Each arrow is two nested chevrons"
  },
  {
    "category": "Arrows",
    "name": "Glow",
    "label": "1.0",
    "range": "0 to 2",
    "help": "The neon light running along them. 0 turns it off"
  },
  {
    "category": "Arrows",
    "name": "Road opacity",
    "label": "100%",
    "range": "30 to 100%",
    "help": "How solid the road band is. Below 100% the game dithers it"
  },
  {
    "category": "Arrows",
    "name": "Appear within",
    "label": "591 ft",
    "range": "98 to 1640 ft",
    "help": "How far ahead the arrows start to show, in full with the animated glow. The road band reaches this far too, up to 315 ft"
  },
  {
    "category": "Arrows",
    "name": "Fade length",
    "label": "98 ft",
    "range": "10 to 394 ft",
    "help": "How gradually they fade out on approach"
  },
  {
    "category": "Arrows",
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
    "category": "Combat and hotkeys",
    "name": "Units",
    "label": "Feet",
    "range": "Feet / Meters",
    "help": "For every distance in the menus"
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
    "help": "Lives on More → Debug. Nothing is collected until you press Record session."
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
  }
];
