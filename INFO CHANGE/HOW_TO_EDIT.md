# How to Customize Your Website (VS Code Only — Hidden From Her)

All website customization lives here in **`INFO CHANGE/`** so there are **no editor buttons** on the live screen when she opens the site.

## 1. Edit Names, Letter, Blush Lines, Colors & Design
Open **[`customize.ts`](./customize.ts)** in VS Code, edit anything you like, and press **`Ctrl + S`**:
- **Names & Countdown**: `herName`, `yourName`, `targetDate`
- **Design & Theme**: `theme` (`"midnight"`, `"rose"`, `"aurora"`, `"velvet"`, `"lavender"`), `customAccent`, `fontStyle`, `heroLayout`, `surfaceStyle`, `fireworkMode`
- **Blush Prompt & "Plz Plz Plz" / "Finally, I got you!"**: `teaseGate`
- **Hindi Bollywood Romantic Songs**: `music.defaultSong` (`"kaun-tujhe"`, `"midnight-medley"`, `"raabta"`, `"tum-hi-ho"`, `"pehla-nasha"`, `"tera-ban-jaunga"`, `"kal-ho-naa-ho"`, `"kesariya"`), `music.autoCycle`, or `music.customAudioUrl` (import your own `.mp3`)
- **Love Letter, Keepsakes & Gallery**: `letterHeading`, `letterBody`, `reasons`, `memories`

When `npm run dev` is running, saving `customize.ts` updates the live website immediately!

## 2. Change or Add Photos
1. Drop your photos into **`INFO CHANGE/photos/`** (for example `memory1.jpg`).
2. Replace `INFO CHANGE/photos/her-portrait.jpg` directly, **or** import new photos at the top of `customize.ts`:
   ```ts
   import memory1 from "./photos/memory1.jpg";
   ```
   and set `image: memory1` inside `memories`.

## 3. Build Her Standalone Gift File
Run `npm run build` in `d:\Coding\January` to bake all your edits and photos from `INFO CHANGE/` into a single clean `dist/index.html` file.
