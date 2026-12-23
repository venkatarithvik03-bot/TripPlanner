# TripPlanner

Compares the round-trip cost of bike, bus, train, cabs and rentals from your location, using fetched road distances. Works offline after the first visit.

App: https://venkatarithvik03-bot.github.io/TripPlanner/

## Turn on the website

Open **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then **Save**. It is live after a minute or two.

## Install on a phone

Open the app address once with internet.

- Android (Chrome): menu > **Add to Home screen** or **Install app**.
- iPhone (Safari): Share > **Add to Home Screen**, then open it once from the icon while online.

## Update prices

Change them inside the app, or edit the numbers in the `const R=` line of `index.html`.
After editing a file, raise `trip-compare-v4` to `v5` in `sw.js` so phones pick up the change.
