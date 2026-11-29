# Pings from the Feudal Age

A compact Age of Empires II inspired sound panel for Herdr: a castle scene above two alert previews, with one action to set the Barracks sound for blocked agents and the Siege Workshop sound for completed agents. The screenshot shows its image-only preview mode in one tab, with the generated gameplay scene filling the work area behind Herdr’s standard chrome. ![Pings from the Feudal Age](preview.png)

## What you see

The default sound panel docks on the right at 360 px wide. A small gold heading and the “Pings from the Feudal Age” title sit above a 332 × 184 px Age of Empires II gameplay scene. Below it, two rows on a raised theme-colored surface show Barracks / “Blocked · an agent needs you” and Siege Workshop / “Done · an agent has finished”. Each row has a muted gold Preview button. A brighter gold Apply both alert sounds button sits beneath the rows, followed by a status line and a short settings note. The panel uses Herdr theme colors for its surfaces and text. In image-only mode (`props().previewOnly === true`), the artwork fills the tab’s main work area; Herdr’s sidebars, header, and footer remain around it.

## How it behaves

Preview plays the matching MP3 and updates the status line. Apply both alert sounds writes `sounds.blocked` and `sounds.done` to `settings.json`, preserving the rest of the file and retrying if another settings edit races the write. It leaves `sounds.enabled` as-is. Herdr then uses the selected sounds for blocked and done alerts. There are no key bindings, hover actions, agent-status animations, or movable regions.

## Built from

Create `mods/age-of-empires/mod.json` with `place: "right"`, `size: 360`, and title `Pings from the Feudal Age`. `mods/age-of-empires/main.js` exports a `View` that draws the sound controls by default and the edge-to-edge image when `props().previewOnly` is true. It calls `theme()`, `props()`, `appHome()`, `readTextFile()`, `writeTextFile()`, and `playSound()` from `herdr`; it runs no programs and makes no network calls. The MP3 paths are relative to the Herdr app folder: `mods/age-of-empires/aoe-barracks.mp3` for blocked and `mods/age-of-empires/aoe-siege-workshop.mp3` for done. `aoe2-gameplay.png` is the generated Age of Empires II inspired panel artwork. There is no `keys.json` snippet because the panel has no keyboard actions.

## Watch out

Install the complete `mods/age-of-empires/` folder so both MP3 paths and the image resolve. Applying alerts needs a writable `settings.json`; its other keys are preserved, but sound playback still follows `sounds.enabled`. Herdr panels use GPUI elements, not browser HTML or CSS. The fixed 332 × 184 px image is intended for the 360 px dock; a much narrower panel may clip it. The artwork is an Age of Empires II inspired generated scene, not a captured game frame.

## Done when

- `herdr-app check ~/.config/herdr-app/mods/age-of-empires` passes.
- In Herdr, the panel shows the scene, both sound rows, Preview buttons, and Apply button.
- Each Preview button plays its corresponding bundled MP3.
- Apply writes the two relative sound paths to `settings.json` while retaining unrelated settings.
- `herdr-app shot preview.png` captures the panel inside the Herdr window.
