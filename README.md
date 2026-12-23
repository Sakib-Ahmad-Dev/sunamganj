# Sunamganj, land of haors

A website about Sunamganj, Bangladesh, in English and Bangla. Scrolling takes you through a village kusti match, Tanguar Haor, Niladri Lake, the Jadukata river, Shimul Bagan, the Abduz Zahur Bridge and Hason Raja's songs. Below that is a guide with a kusti chapter, a map, seasons, history and directions.

Live site: https://sakib-ahmad-dev.github.io/sunamganj/

## Run it locally

There is no build step.

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Files

- `index.html`: page structure and scene text
- `film.js`: scroll-driven scenes and guide interactions
- `content.js`: places, seasons, history, kusti terms, sources and photo credits
- `map.js`: upazila shapes
- `style.css`: styles

## Credits

Most images in `img/` are adapted from Wikimedia Commons photographs under CC BY-SA 3.0 or 4.0, and the adapted versions stay under the same licences. Each photographer, licence and original is listed in `CREDITS` in `content.js` and in the site footer. The bridge and the kusti pictures are drawings. Map shapes come from geoBoundaries. Facts are sourced in the footer.
