# AGENTS.md - blunder-viewer

Static site for blunder-killer. No build step. Hosted on GitHub Pages (gh-pages branch).

- index.html: parses URLSearchParams arrays fen[], played[], best[], eval[] and renders chessboards via chessboard.js + chess.js.
- 404.html: SPA redirect preserving query string.
- Blunder data comes from blunder-killer BlunderViewerService.buildViewerUrl.
- FEN values are URL-encoded with %20 for spaces (not +).
