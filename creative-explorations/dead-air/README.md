# Dead Air / Stillwave · Haunted

A haunted last broadcast turns a dead URL into a path toward four real destinations. Visitors can tune with the keyboard-friendly range control or station presets, watch the URL-shaped signal and receiver meter respond, or start and stop a silent band scan. Tune to About and back to Home to reveal the night operator's last message. No audio plays.

The visual feedback uses small, purpose-built CSS and SVG interactions in the existing no-dependency page; the prototype does not currently use React or import React Bits components.

Run `npm start`, then open `http://127.0.0.1:4178/off-air/404` to see the real 404 response. The home route is `/`. The original SVG and generated `.ico` favicon are included; unknown paths return the custom page with status 404. The live preview is [Stillwave](https://hack404-stillwave.localfrost16.chatgpt.site/).

## Deploying this entry to Netlify

The repository contains a Netlify `_redirects` file. Configure the deploy from this directory (`final-entries/creative-explorations/dead-air`) with no build command and `.` as the publish directory. This publishes the static pages, `favicon.svg`, and the real 404 fallback. The Node server is only for local development; Netlify uses the static files and `_redirects`.

After deploying, check both missing paths and key assets on the deployed hostname:

```sh
curl -I https://YOUR-SITE.netlify.app/nope
curl -I https://YOUR-SITE.netlify.app/deep/missing/route
curl -I https://YOUR-SITE.netlify.app/
curl -I https://YOUR-SITE.netlify.app/style.css
curl -I https://YOUR-SITE.netlify.app/app.js
curl -I https://YOUR-SITE.netlify.app/favicon.ico
```

The two missing paths must return 404; home and assets must return 200. The local Node server has been checked for these status codes. Verify the deployed favicon route along with missing paths, home, and assets.

## Submission copy and disclosure

**Story:** Stillwave treats a broken address as the last frequency of a quiet station. Tune through four working destinations, or find the night operator's final message and follow the signal home.

**Assets:** The receiver artwork and favicon are inline, original SVG/CSS. No external fonts, images, or audio are used.

**AI disclosure draft:** OpenAI Codex assisted with design comparison, interaction planning, copy, frontend implementation, and QA. Confirm and add any other AI tools used by the team before submitting.
