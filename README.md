# TripPlanner

Compares the round-trip cost of bike, bus, train, cabs and rentals from your location, using fetched road distances. Works offline after the first visit.

It also has a trip budget, return planner, weather, WhatsApp sharing, trips with several stops, petrol pumps, food and toilets on the way, an expense tracker, saved places and trips, and a Telugu version.

App: https://venkatarithvik03-bot.github.io/TripPlanner/

## Turn on the website

Open **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then **Save**. It is live after a minute or two.

## Install on a phone

Open the app address once with internet.

- Android (Chrome): menu > **Add to Home screen** or **Install app**.
- iPhone (Safari): Share > **Add to Home Screen**, then open it once from the icon while online.

## Correct a Telugu word

Edit the right-hand text in `te.js`. Leave the English on the left as it is.

## Update prices

Change them inside the app, or edit the numbers in the `const R=` line of `index.html`.
After editing a file, raise `trip-compare-v9` to `v10` in `sw.js` so phones pick up the change.
