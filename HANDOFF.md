# Handoff (2026-12-22)

A one-off birthday card. Not part of any other project.

- Live: https://wolflineai.github.io/greek-mama/ (GitHub Pages, branch `main`, root). A push to `main` goes live in about a minute.
- Writing screen: the same address with `#write` at the end. Her link is the address with `#m=<message>`; the message is never stored on a server.
- Everything is in `index.html` (styles, the WebGL carving and lighting, particles, the sheets). `sw.js` keeps it working offline. `tools/` (icon and preview drawing) is not in the repo.

## Done and checked in desktop Chromium (390x760, 375x560, 1440x900), no console errors
- Doors open by themselves after two seconds. Greek key frame, temple, cross with rays, glints.
- Writing, the send sheet, the link, "see it the way she will".
- Saved picture: 1170x2280, keeps every word of a 1,400 character message.
- An empty or broken link shows a default blessing, never the writing screen.

## Not checked
- A real iPhone: Add to Home Screen keeping the `#m=` part, the status bar area, door swing speed.
- The service worker: registration failed inside the test browser pane ("unknown error fetching the script"); `sw.js` itself answers 200.

## To change it
Clone, edit `index.html`, serve the folder with any static server, look at 390 wide, push to `main`.

## Decided
- No song. He said "no take the song out" on 2026-12-22; the card is silent. Do not add music back unless he asks.
