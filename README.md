# CineCam 2.1.2 website
Open index.html locally or upload this directory to a static host. This is a website preview. The game mod is distributed separately. The release link lives in config.js.

![CineCam 2.1.2](media/features/cover.webp)

`features.html` is the player page for the camera and driving features. It uses the posters in `media/features/`. The site nav and footer link to it. Home stays on index.html.

## Feature posters
These shots are the new marketing cards.

| Look | Poster |
| --- | --- |
| Cinematic chase | ![Cinematic chase](media/features/cinematic.webp) |
| Flying drone | ![Flying drone](media/features/flying-drone.webp) |
| Camera collision | ![Camera collision](media/features/collision.webp) |
| Chopper chase | ![Chopper chase](media/features/chopper.webp) |
| Rider | ![Rider view](media/features/rider.webp) |
| Water routes | ![Water routes](media/features/water.webp) |
| Reverse | ![Reverse view](media/features/reverse.webp) |
| Custom presets | ![Custom presets](media/features/presets.webp) |
| Setup | ![CineCam setup](media/features/setup.webp) |
| Report a bug | ![Report a bug](media/features/report.webp) |

## Adding gameplay
1. Keep all the PNG artwork. Put your footage in media/ beside it. Use 16:9 WebM, MP4 or animated WebP. A still WebP or JPEG works too.
2. In media.js, fill in the matching empty string in replacements. For example, set "drift" to "drift.webm" and "rider-close" to "helmet.webp". File names are case sensitive. Each entry drives its gallery card, expanded view and matching camera guide. Use demoFiles for a different cut in the camera guide. The two drone entries share one starting poster but take independent clips.
3. Set trailerFile to the trailer filename when ready. It has its own player and controls.
4. Publish media.js and your files together. If a slot is blank, missing or fails to decode, the artwork remains. No gameplay or trailer was supplied with this build.

Artwork stays visible for 1.5 seconds in view, or longer if the clip is buffering. The crossfade takes 0.6 seconds. Inline videos loop muted. The hero uses the original PNGs and its pause button is independent. Reduced motion starts the camera guide on artwork and keeps gallery cards still.

## Updating the site
CHANGELOG.md is the supplied release history. changelog.html renders it with version links and the active theme. settings.js contains the settings reference rows, including Debug bug report. The website follows the EST holiday schedule in holiday.js and shares manual theme choices with the changelog until the next seasonal boundary.

The Get Started card includes a browser recreation of the supplied CineCam menu. It follows the active site theme. All demo settings are local to the browser. Debug has no connection to the game. The driving simulator stays disabled.

`report.html` is the player guide for recording and sending a bug report. The preview menu cannot upload a session.

## Install answers
This public site does not host the admin reports. Those live in the separate `cinecam-admin` site. Players never receive a Supabase URL, anon key, or service role key.

The installer asks the share API for a one-time token, hashes that token with the answers, and posts the hash. The API checks the token and stores the row. A bug report uses the same token path on `/bug`, and only after the player recorded a session, stopped it, and pressed Send report. The installer starts a background helper that posts that recording while the player stays in the game. Admin reads require a Supabase Auth session for a user whose `app_metadata.role` is `cinecam_admin`.

The live share API is `https://uxdnpizkjgxpfisyysjg.supabase.co/functions/v1/cinecam`. The admin site reads that API after a Supabase Auth session. Players never receive a database key.

For local checks, run `share_server.py` with `CINECAM_SUPABASE_URL` and `CINECAM_SUPABASE_ANON_KEY` set, then point `install_share.json` at `http://127.0.0.1:8787`.
