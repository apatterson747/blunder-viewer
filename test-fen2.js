const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="board"></div></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.$ = global.jQuery = require('jquery');

const chessboardCode = require('fs').readFileSync('node_modules/@chrisoakman/chessboardjs/dist/chessboard-1.0.0.js', 'utf8');
eval(chessboardCode);

const fen = '2k1r3/ppp4p/2n5/RQ6/4p3/2p1PP1P/2N2KP1/7R b - - 0 28';

try {
  const board = window.Chessboard('board', { 
    position: fen, 
    showNotation: true,
    orientation: 'black'  // Try black orientation since it's black to move
  });
  console.log('Chessboard created successfully with black orientation');
} catch(e) {
  console.log('Chessboard constructor error (black):', e.message);
}

try {
  const board = window.Chessboard('board', { 
    position: fen, 
    showNotation: true,
    orientation: 'white'
  });
  console.log('Chessboard created successfully with white orientation');
} catch(e) {
  console.log('Chessboard constructor error (white):', e.message);
}