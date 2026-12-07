# blunder-viewer

Static GitHub Pages site that renders chess blunder analysis. The Quarkus app `blunder-killer` generates URLs to this site and emails them.

## URL format

```
https://apatterson747.github.io/blunder-viewer/index.html?fen[]=...&played[]=...&best[]=...&eval[]=...
```

Multiple blunders are encoded as parallel arrays. Values are URL-encoded.

## Local preview

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Deploy

Push to the `gh-pages` branch and enable GitHub Pages in repo settings.
