const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="board"></div></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
console.error('JSDOM ready');

const $ = require('jquery');
console.error('jQuery ready');

const chessboardCode = require('fs').readFileSync('node_modules/@chrisoakman/chessboardjs/dist/chessboard-1.0.0.js', 'utf8');
eval(chessboardCode);

console.error('Chessboard loaded:', typeof window.Chessboard);

const fen = 'Q5k1/p1p3p1/6q1/2p4p/3p4/6rP/PPPB2P1/4RK2 b - - 2 28';
console.error('fenToObj result:', window.Chessboard.fenToObj(fen));