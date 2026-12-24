# CineCam 2.1.0 website
Open index.html locally or upload this directory to a static host. This is a website preview. The game mod is distributed separately. The release link lives in config.js.

## Adding gameplay
1. Keep all the PNG artwork. Put your footage in media/ beside it. Use 16:9 WebM, MP4 or animated WebP. A still WebP or JPEG works too.
2. In media.js, fill in the matching empty string in replacements. For example, set "drift" to "drift.webm" and "rider-close" to "helmet.webp". File names are case sensitive. Each entry drives its gallery card, expanded view and matching camera guide. Use demoFiles for a different cut in the camera guide. The two drone entries share one starting poster but take independent clips.
3. Set trailerFile to the trailer filename when ready. It has its own player and controls.
4. Publish media.js and your files together. If a slot is blank, missing or fails to decode, the artwork remains. No gameplay or trailer was supplied with this build.

Artwork stays visible for 1.5 seconds in view, or longer if the clip is buffering. The crossfade takes 0.6 seconds. Inline videos loop muted. The hero uses the original PNGs and its pause button is independent. Reduced motion starts the camera guide on artwork and keeps gallery cards still.

## Updating the site
CHANGELOG.md is the supplied release history. changelog.html renders it with version links and the active theme. settings.js contains the 55 reference rows. The website follows the EST holiday schedule in holiday.js and shares manual theme choices with the changelog until the next seasonal boundary.

The Get Started card includes a browser recreation of the supplied CineCam menu. It follows the active site theme. All demo settings are local to the browser. Debug has no connection to the game. The driving simulator stays disabled.
