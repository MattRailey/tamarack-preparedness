# Tamarack Preparedness

Railey family emergency / grid-down app. It works offline on every device and syncs through Dropbox when there's a connection.

## Files (all go in the GitHub repo `tamarack-preparedness`)
- tamarack-preparedness.html: the app
- sw.js: keeps the app available offline
- manifest.webmanifest, icon-*.png: home-screen install

## Data (in Dropbox, never on GitHub)
- /Railey Preparedness/preparedness.json: all supplies, equipment, contacts, checklists, people (readable JSON; each record has updatedAt, and the newest edit wins)
- /Railey Preparedness/manuals/: manual PDFs and photos
- /Railey Preparedness/photos/inbox/: photos sent from the app for Claude to process

## Setup
1. GitHub: create a new public repo `tamarack-preparedness`, upload all the files above, then Settings → Pages → main / root.
2. Dropbox app console (the same app the library uses): Settings → add redirect URI
   https://mattrailey.github.io/tamarack-preparedness/tamarack-preparedness
3. Open the page, go to More → paste the app key → Connect Dropbox. Do this once per device.
4. iPhone: Share → Add to Home Screen. Open it once while online so it caches for offline use.
