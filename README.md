# China Trip Planner

An offline-capable web app (PWA) for planning a Hong Kong, Shenzhen and Guangzhou trip day by day.
It has the same features as the original planner: idea bank, city tagging, drag or tap to schedule,
transit and notes, undo, and copy itinerary. It also adds backup and restore files.

## Put it on your phone

1. Host this folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages).
2. Open the link on your phone **with an internet connection** the first time.
   - **iPhone:** open it in Safari, tap Share, then **Add to Home Screen**.
   - **Android:** open it in Chrome, then tap **Install** (or ⋮ menu → **Add to Home screen / Install app**).
3. Open it from the home screen and tap **Restore backup** at the bottom to load your plan file.
4. After that it works with no connection.

## Where your plan is kept

Only on that device, in the installed app's storage. Nothing is sent anywhere.
Use **Save backup** now and then, and use **Restore backup** to move the plan to another device.
On iPhone, the home screen app keeps its own copy, separate from Safari's.

## Files

- `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`: the app, ready to host
- `src/`: templates and the build script (`python3 src/build.py` rebuilds `index.html` and `sw.js`)
- Fonts: Barlow and Barlow Condensed, SIL Open Font License (see `fonts/OFL-*.txt`)
