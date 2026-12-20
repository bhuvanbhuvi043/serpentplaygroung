# Serpent Playground Word

Word Serpent is a welcoming, mobile-first word adventure. Players guide a friendly serpent, collect letter apples, discover English words, and explore at their own pace. The redesign is guided by a simple idea: curiosity brings people together, and everyone deserves a kind place to learn.

The web game is at version 1.0.0. The [Android build](PLAY_STORE_CHECKLIST.md) is version 1.0.1 (build 2) for Android 7.0 and later.

Live game: https://bhuvanbhuvi043.github.io/serpentplaygroung/

## Features

- 50 secret word-finding stages.
- Mobile tap steering across the game surface, plus keyboard controls on desktop.
- Smooth wrap-around snake movement; only body collision ends the run.
- Snake body letters and highlighted found-word groups.
- Repeating stage letter banks so the same letters keep respawning after apples are eaten.
- Stage cards with star unlock requirements.
- Percentage progress, stage stars, limited coin rewards, and 5-coin clues.
- Reaction emojis, generated background music, and browser speech for snake voice.
- Responsive phone layout with a taller 20 by 26 play board.
- Custom Serpent Playground Word logo and active board artwork.
- A gentler welcome that values curiosity, kindness, and belonging over speed.
- Sound starts off and can be turned on or off from the welcome screen or game menu.
- Translation-ready English copy catalog with in-page fallback text.
- Clear keyboard focus, larger touch targets, reduced-motion support, and forced-color outlines.

## Folder Structure

```text
.
|-- assets/
|   `-- images/         Logo and active board backgrounds
|-- src/
|   |-- js/
|   |   |-- i18n.js         English copy catalog and locale entry point
|   |   `-- perfect-game.js
|   `-- styles/
|       `-- perfect-game.css
|-- index.html          Playable game
|-- package.json        Local static-server script
|-- privacy.html        Privacy policy for Play Store listing
|-- PLAY_STORE_CHECKLIST.md
|-- COPYRIGHT.md
`-- LICENSE
```

## Run Locally

From the project root:

```bash
npm start
```

Then open:

```text
http://localhost:8080
```

You can also run any static web server from this folder, because the game is a browser-only HTML, CSS, and JavaScript project.

## Gameplay Notes

- Target words stay hidden until the player finds them.
- Completed stage cards show the words already discovered.
- Stage 1 starts with the letters `E N D T`, allowing words such as `END`, `NET`, and `TEN`.
- Clues highlight the next useful letter and cost 5 coins.
- Coins are intentionally limited so clues stay valuable.
- Sound and snake speech are optional and can be enabled from the welcome screen or mission drawer.

## Design Principles

- **Belonging:** friendly, plain language welcomes different ages and learning levels without assuming a player's background.
- **Agency:** players can choose sound, pace, touch, or keyboard controls.
- **Kind feedback:** mistakes invite another try instead of shame or punishment.
- **Room to grow:** English is the first language; `src/js/i18n.js` keeps the welcome copy in a keyed catalog so more languages can be added with reviewed translations.

## Copyright And License

Copyright (c) 2026 bhuvanbhuvi043. Released under the BSD 2-Clause License. See [LICENSE](LICENSE) and [COPYRIGHT.md](COPYRIGHT.md).

## Android Release

The Android project is in `android/`. Release APK/AAB files are generated into `outputs/android/` and are intentionally not committed to Git.

Use the AAB for Google Play Console and the APK for direct phone testing.
