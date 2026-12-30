# CineCam V3 website
Open `index.html` locally or serve the directory with `python -m http.server`. The mod is distributed separately. Download links open the CineCam Releases page.

![CineCam Studio in Sidepanel layout](media/v3-sidepanel.webp)

`features.html` groups the illustrated features by Studio tab and activity. The home page uses the 38 concept scenes in `media/v3/`. The smaller `-sm.webp` versions are for tiles and thumbnails. The `poster-` files contain lettering and appear in the feature catalog and documentation.

## Official demo
The home page shows the official V3 demo. `media/v3/demo-poster.webp` is the still. A click loads `https://www.youtube-nocookie.com/embed/yaQeRsFe6uY`. The YouTube page is `https://youtu.be/yaQeRsFe6uY`.

## Adding gameplay
Put the MP4 in `media/` and add its `file`, display `name` and `camera` key to the catalog in `clips.js`. Use a scene key from `media.js` for `camera` and optionally set `art` to a different scene for the guide thumbnail. The site displays WebP concept art until someone clicks a play button. Closing the modal removes the player iframe.

## Updating the site
`guide.html` is the web edition of the V3 README. `CHANGELOG.md` and `changelog.html` include the V3 notes and detailed release history. Keep both editions in sync. `settings.js` supplies the reference rows. The website follows the EST holiday schedule in `holiday.js` and shares manual theme choices until the next seasonal boundary.

Get Started has interactive Sidepanel, Blueprint and Compact layouts. Each links to its original `media/v3-*.webp` concept. All layouts use the same browser-local settings and site theme. At 760px and below the menu is replaced by “View on desktop”. Auto Drive and report actions are illustrative only.

`report.html` is the player guide for recording and sending a bug report. The preview menu cannot upload a session.

## Install answers
This public site does not host the admin reports. Those live in the separate `cinecam-admin` site. Players never receive a Supabase URL, anon key, or service role key.

The installer asks the share API for a one-time token, hashes that token with the answers, and posts the hash. The API checks the token and stores the row. A bug report uses the same token path on `/bug`, and only after the player recorded a session, stopped it, and pressed Send report. The installer starts a background helper that posts that recording while the player stays in the game. Admin reads require a Supabase Auth session for a user whose `app_metadata.role` is `cinecam_admin`.

The live share API is `https://uxdnpizkjgxpfisyysjg.supabase.co/functions/v1/cinecam`. The admin site reads that API after a Supabase Auth session. Players never receive a database key.

For local checks, run `share_server.py` with `CINECAM_SUPABASE_URL` and `CINECAM_SUPABASE_ANON_KEY` set, then point `install_share.json` at `http://127.0.0.1:8787`.
