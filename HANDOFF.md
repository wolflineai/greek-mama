# Handoff (2026-12-22, evening)

A one-off birthday card. Not part of any other project.

- Live: https://wolflineai.github.io/greek-mama/ (GitHub Pages, branch `main`, root). A push to `main` goes live in about a minute. That address is the whole card: there is nothing to add to it.
- Rocco's letter is built in (`LETTER` in `index.html`), word for word as he typed it. The writing screen (`#write`), the message in the link (`#m=`) and "Send to Mama" are gone; an old link with `#m=` shows the built-in letter.
- Everything is in `index.html`. `sw.js` keeps it working offline.

## How the picture is made
- One WebGL1 canvas. The frame, doors, temple, sheet and her name in gold are carved once as heights (two baked sets: doors, temple), then lit every frame by one cheap pass with soft shadows.
- Depth: the frame holds still; what lies deeper slides a few pixels with a finger or the tilt of the phone.
- The seal's words and "GREEK MAMA" are drawn to a small canvas once and pressed into the gold by the shader.
- The doors are live until they part; the two swinging leaves are a still taken that instant.
- No song, no confetti, no petals, little glow (his words: "take some of the excessive glowing out"). One plain gold cross on the gable, no ring (he disliked the ringed one).

## Checked in desktop Chromium with the Mac's GPU (390x760, 390x664, 1440x900), console clean
- Doors open by themselves after about two seconds; the seal splits with them.
- The whole letter shows with no scrolling: 16px at 390x760, 14px at 390x664, 18.5px on a computer.
- Saved picture: 1170x2280, same words as the screen.
- A blind judge shown the old and new stills picked the new one as clearly more real (6 against 4 of 10) and slightly more modern (5.5 against 4). That judging was one round before the last pass (less glow, plain cross, cleaner small lettering, gold that mirrors a room); the last pass was not judged again.

## Not checked
- A real iPhone: speed, the tilt, Add to Home Screen, the status bar area. The Safari engine in the test tool closed its page on the old card as well as the new one, so it proved nothing either way.
- The service worker inside the test browser.

## To change it
Clone, edit `index.html`, serve the folder with any static server, look at 390 wide, push to `main`.

## Decided by Rocco
- No song (2026-12-22: "no take the song out"). Do not add music back unless he asks.
- The letter is built in "where nobody can change it".
- "It's got to look like it's made in 2040"; "take some of the excessive glowing out".
