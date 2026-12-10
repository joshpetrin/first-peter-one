# First Peter One

A study app for memorizing 1 Peter 1. One TypeScript project runs on iPhone, Android, and the web.

The chapter is bundled in three public-domain translations: the World English Bible, the King James Version, and the American Standard Version. A reader picks one. Progress for each translation stays on the device.

## Why this is not a Swift project

iPhone apps can be written in Swift, and Android apps in Kotlin. Those are two separate apps. This computer is Linux, and Xcode (the tool that builds Swift apps) runs only on a Mac.

This project uses [Expo](https://docs.expo.dev/) and [React Native](https://reactnative.dev/). The screens are written once. Expo builds the iPhone app and the Android app from that same code. You do not need to learn Swift to keep going.

## Run it on this computer

Node.js 22 or newer is required. On this machine it is installed at `~/.local/node`. If `node` is not found, add it to your path:

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

Then, from this folder:

```bash
npm install
npm test
npm run web
```

The web app is the fastest way to try the screens here. `npm start` opens the same project for a phone.

## Run it on an Android phone

1. Install [Expo Go](https://expo.dev/go) from the Play Store.
2. Run `npm start` on this computer.
3. Scan the QR code with Expo Go. The phone and the computer need to be on the same network.

An Android emulator from Android Studio also works: `npm run android`.

## Run it on an iPhone

Expo Go from the App Store can load the project the same way, over the same network.

Building an app you can submit to the App Store needs an Apple Developer account. The build can run in the cloud, so it does not need a Mac:

```bash
npx eas-cli@latest build --platform ios
```

`npm run ios` only works on macOS, because that command opens the iOS Simulator.

Android store builds use the same service:

```bash
npx eas-cli@latest build --platform android
```

## Translations and copyright

NIV, ESV, NASB, CSB, and NLT are copyrighted. They are not in this app. Ship a copyrighted text only if you have a license.

| Translation | What to know |
| --- | --- |
| World English Bible | Public domain. This is the default. |
| King James Version | Public domain in the United States. In the United Kingdom, the Crown holds the right to print it. |
| American Standard Version (1901) | Public domain. Verse 3 had a missing space in the source feed; that space is restored. |

Texts came from `api.getbible.net` (book 60, chapter 1).

To add a translation you have permission to distribute:

1. Add `src/data/your-id.json` with `id`, `name`, `abbreviation`, `license`, `note`, `source`, and `verses` (`verse` number and `text`).
2. Import it in `src/lib/translations.ts` and add it to `bundled`.

Progress is stored per translation, so learning the KJV does not mark the WEB memorized.

## What the app does

- Home: choose a translation and see how many verses are memorized.
- Read: the whole chapter. Tap a verse to practice it.
- Practice: hide words, show first letters, or cover the verse. You mark it “Still learning” or “Memorized.” The app does not listen to you.
- Progress: all 25 verses, colored by status.

## Project map

- `src/app` — screens and navigation
- `src/data` — the chapter text
- `src/lib/memorize.ts` — which words a drill hides
- `src/lib/progress.ts` — verse status
- `src/lib/storage.ts` — saves the choice and the marks on the device
- `scripts/make-icons.py` — redraws the icon

```bash
npm test
npm run typecheck
```

## What is left before a group uses it

Store listings, an Apple Developer account, a Google Play account, and any licensed translation still have to be added. The icon is a simple “1 Peter” mark. Replace it before you ship if you want something else.
