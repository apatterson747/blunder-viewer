const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="board"></div></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.$ = global.jQuery = require('jquery');

const chessboardCode = require('fs').readFileSync('node_modules/@chrisoakman/chessboardjs/dist/chessboard-1.0.0.js', 'utf8');
eval(chessboardCode);

console.log('Chessboard loaded:', typeof window.Chessboard);

const fen = '2k1r3/ppp4p/2n5/RQ6/4p3/2p1PP1P/2N2KP1/7R b - - 0 28';
console.log('Testing FEN:', fen);

try {
  const result = window.Chessboard.fenToObj(fen);
  console.log('fenToObj result:', result);
} catch(e) {
  console.log('fenToObj error:', e.message);
}

try {
  const board = window.Chessboard('board', { position: fen, showNotation: true });
  console.log('Chessboard created successfully');
} catch(e) {
  console.log('Chessboard constructor error:', e.message);
}