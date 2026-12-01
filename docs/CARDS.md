# Live card updates

The installed app (iPhone, Android, home-screen web app) downloads the latest deck from

    https://raw.githubusercontent.com/detonscience/buoy-cards/main/cards.txt

at most twice a day, keeps it on the phone, and uses it instead of the built-in deck.
Offline, or if the download fails or has fewer than 100 valid cards, the app keeps the last good deck
(or the built-in one). Nothing about the person is sent: it is a plain file download.

## Setup (once)
1. Create a **public** GitHub repo `detonscience/buoy-cards` (public so phones can read it without a password).
2. Put `src/cards.txt` from this repo in it as `cards.txt` on `main`.

## Shipping new cards
Edit `cards.txt` in buoy-cards and commit. Phones pick it up within about 12 hours, no app update needed.
Also copy the change into `src/cards.txt` here so new installs start with it.

Format: `habit|tone|tags|text`, one card per line, `#` for comments (see the header of src/cards.txt).
Lines with an unknown habit or tone are skipped, text is shown as plain text (no HTML).
