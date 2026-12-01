# Buoy

A free, private companion for drinking less. Set your number before the first drink, log each one with a tap, and let Buoy check in and help you ride out the urge for "one more".

**Buoy's promise:** free for good (no trial, no subscription, no locked features), no account, and your data never leaves your phone.

## What's here

| Path | What it is |
| --- | --- |
| `src/buoy.html` | The whole app in one file. The same file is published as the Claude artifact. |
| `src/cards.txt` | The reality-check card deck, one card per line (`habit|tone|tags|text`). Run `npm run cards` to inline it into the app. |
| `scripts/build.mjs` | Wraps `src/buoy.html` into `www/index.html` with the web-app manifest and offline support. |
| `www/` | Installable web app (PWA): manifest, offline service worker, icons. |
| `capacitor.config.json` | Native shell for Android and iOS. Adds real local notifications (night check-ins and a daily "set your number" reminder) through `@capacitor/local-notifications`. No server needed. |
| `.github/workflows/android.yml` | Builds a debug Android APK on every push to `main`. Download it from the run's Artifacts. |
| `.github/workflows/ios.yml` | Builds the iPhone app on a cloud Mac and uploads it to TestFlight. One-time Apple setup: [docs/IPHONE.md](docs/IPHONE.md). Live card updates: [docs/CARDS.md](docs/CARDS.md). |
| `assets/` | App icon and splash screen; `npm run icons` makes every size. |

## Run it

```bash
npm install
npm run build          # makes www/index.html
npx serve www          # try the web app at http://localhost:3000
npm run android        # opens Android Studio (needs Android Studio installed)
npm run ios            # opens Xcode (needs a Mac with Xcode)
```

## How it compares

Built by looking at what people love and hate about existing drink-less apps (Reframe, Sunnyside, Try Dry, I Am Sober, DrinkControl):

- **No paywall or billing.** The top complaints about paid apps are charges after cancelling, hidden prices and locked features.
- **No sign-up and no cloud data.** Other apps ask for email, phone or long intake quizzes and store answers on their servers.
- **Slips never reset progress.** Total drink-free days always count up, unlike streak-only apps.
- **Half drinks, quick logging, logging for yesterday.**
- **Money, drinks and calories saved** against your own usual week, free.
- **Check-ins you control**, instead of a flood of automated texts.

Buoy is not medical care. Stopping heavy drinking suddenly can be dangerous; see the Help tab.
