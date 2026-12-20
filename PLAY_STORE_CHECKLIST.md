# Play Store Release Checklist

## Build the Android bundle

Install Android SDK Platform 36 and use Gradle 9.3.1. The release build reads the upload key settings from `android/keystore.properties` or from the file specified by `SERPENT_SIGNING_PROPERTIES`. A relative `storeFile` is resolved from the folder containing that properties file. Keep both the properties file and the private key out of Git.

Run the following command from the repository root to build the signed bundle.

```sh
gradle -p android :app:bundleRelease
```

Gradle writes the Android App Bundle for Google Play to this path.

```text
android/app/build/outputs/bundle/release/app-release.aab
```

The versioned copy for closed testing uses this filename.

```text
outputs/android/serpent-playground-word-v1.0.1-release.aab
```

## App Details

- App name: Serpent Playground Word
- Package name: com.bhuvanbhuvi043.serpentplaygroundword
- Android version 1.0.1 (version code 2)
- Minimum Android 7.0 (API 24) for Play automatic protection
- Target Android 16 (API 36)
- Category: Game
- Suggested genre: Educational or Word
- Privacy policy URL: https://bhuvanbhuvi043.github.io/serpentplaygroung/privacy.html

## Short Description

```text
Guide a snake, collect letters, find secret words, and learn English through stages.
```

## Full Description

```text
Serpent Playground Word is a mobile word-finder snake game where players guide a snake, collect letter apples, and build hidden English words.

Each stage gives a small letter bank and a secret word target count. Players must control the snake carefully, collect useful letters, avoid hitting the snake body, use clues wisely, earn stars, collect limited coins, and unlock new stages.

Features:
- 50 word-finding stages
- Smooth touch controls for mobile play
- Offline gameplay
- Secret target words revealed after discovery
- Stars, coins, clues, and progress tracking
- Colorful snake, apple letters, sounds, and reactions
- No account required
- No ads or tracking SDKs
```

## Data Safety Draft

- Data collected: No
- Data shared: No
- Location: No
- Personal info: No
- Financial info: No
- Photos/videos/audio files: No
- Contacts: No
- App activity collected by developer: No
- Device or other IDs: No
- Ads: No
- Analytics SDK: No
- Account required: No

The app stores gameplay progress locally on the device only.

## Release Notes

```text
<en-US>
Explore 50 offline word puzzles with a gentler starting pace and larger touch controls. Sound starts off, and the game remembers your choice. This update also adds clearer keyboard instructions and support for Android 16.
</en-US>
```

## Closed testing

- Complete the game setup tasks, including the store listing and app-level trader declaration.
- Select the countries and testers for the **Closed testing – Alpha** track.
- Upload the signed bundle, check its version, add the release notes and review any errors.
- Check the changes in Publishing overview before sending them for review.
- Wait for the release to become available to testers before sharing the opt-in link.
