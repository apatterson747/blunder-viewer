const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="board"></div></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.$ = global.jQuery = require('jquery');

const chessboardCode = require('fs').readFileSync('node_modules/@chrisoakman/chessboardjs/dist/chessboard-1.0.0.js', 'utf8');
eval(chessboardCode);

const fen = '2k1r3/ppp4p/2n5/RQ6/4p3/2p1PP1P/2N2KP1/7R b - - 0 28';

// Try approach 1: create with start then position()
try {
  const board = window.Chessboard('board', { 
    position: 'start',
    showNotation: true 
  });
  board.position(fen);
  console.log('Approach 1 (start then position): SUCCESS');
} catch(e) {
  console.log('Approach 1 error:', e.message);
}

// Try approach 2: create empty then position()
try {
  const board2 = window.Chessboard('board', { 
    position: 'empty',
    showNotation: true 
  });
  board2.position(fen);
  console.log('Approach 2 (empty then position): SUCCESS');
} catch(e) {
  console.log('Approach 2 error:', e.message);
}

// Try approach 3: create with no position option, then position()
try {
  const board3 = window.Chessboard('board', { 
    showNotation: true 
  });
  board3.position(fen);
  console.log('Approach 3 (no position then position): SUCCESS');
} catch(e) {
  console.log('Approach 3 error:', e.message);
}