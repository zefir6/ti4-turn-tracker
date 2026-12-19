// node test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('index.html', import.meta.url), 'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const { turnOrder, nextUp, cardsEach, fromTi4score, sameGame, fmt, fromSave } = new Function(src + ';return{turnOrder,nextUp,cardsEach,fromTi4score,sameGame,fmt,fromSave}')();
const P = (id, cards, passed = false) => ({ id, cards, passed });
const ids = (ps, zero) => turnOrder(ps, zero).map(p => p.id);

assert.deepEqual(ids([P(1, [8]), P(2, [3]), P(3, [5])]), [2, 3, 1]);
assert.deepEqual(ids([P(1, [7, 2]), P(2, [3, 4]), P(3, [8, 1])]), [3, 1, 2]);   // lowest of two cards
assert.deepEqual(ids([P(1, [8]), P(2, [1])], 1), [1, 2]);                       // Naalu 0 token
assert.equal(nextUp([P(1, [1]), P(2, [2], true), P(3, [3])], 1), 3);            // skips passed
assert.equal(nextUp([P(1, [1]), P(2, [2]), P(3, [3])], 3), 1);                  // wraps
assert.equal(nextUp([P(1, [1], true), P(2, [2])], 2), 2);                       // last one keeps going
assert.equal(nextUp([P(1, [1], true), P(2, [2], true)], 2), null);              // round over
assert.deepEqual([3, 4, 5, 8].map(cardsEach), [2, 2, 1, 1]);

const save = (players, currentRound = 3) => JSON.stringify({ version: 3, gameState: { currentRound }, playerState: { players } });
const F = (name, value) => ({ name, value });
assert.deepEqual(fromTi4score(save([
  { name: 'Ben', faction: F('The Titans of Ul', 'Titans'), color: 'magenta', totalPoints: 4 },
  { name: '', faction: F('The Naalu Collective', 'Naalu'), color: 'green' },
  { name: 'Dup', faction: {}, color: 'green' },
])), { scores: { 'The Titans of Ul': 4 }, round: 3, zero: 1, players: [
  { name: 'Ben', faction: 'The Titans of Ul', color: 'Pink' },
  { name: '', faction: 'The Naalu Collective', color: 'Green' },
  { name: 'Dup', faction: '', color: 'Red' },                                   // taken colour gets a free one
] });
assert.equal(fromTi4score(save([{}, null], 'x')).round, 1);                     // junk fields fall back
assert.throws(() => fromTi4score('{nope'), /valid JSON/);
assert.throws(() => fromTi4score('{"a":1}'), /ti4score save/);
assert.throws(() => fromTi4score(save(Array(9).fill({}))), /9 players/);
const G = (...f) => f.map(faction => ({ faction }));
assert.equal(sameGame(G('A', 'B'), G('A', 'B', 'C')), true);                    // a player was removed in the tracker
assert.equal(sameGame(G('A', 'D'), G('A', 'B')), false);
assert.equal(sameGame(G('', undefined), G('A')), false);                        // typed-in players never match
assert.deepEqual([0, 59999, 65000, 3600000, 3723000, -5].map(fmt), ['0:00', '0:59', '1:05', '1:00:00', '1:02:03', '0:00']);

const game = { scores: { A: 3, B: 'x' }, clk: { base: 9000 }, s: { view: 'play', live: true, round: 2, turn: 7, cur: 5, zero: 4, since: 4000, gone: 10, now: [2], log: [{ round: 1, turns: 9, ms: 700, by: { 4: 300, 5: 400 } }, { round: '<b>', by: 'x' }, null], players: [
  { id: 4, name: 'Ann', faction: 'A', color: 'Red', cards: [8], used: [], passed: false, ms: 100 },
  { id: 5, name: 'Ben', faction: 'B', color: 'Blue', cards: [2], used: [2], passed: false, ms: 200 } ] } };
const back = fromSave(game, 10);
assert.deepEqual([back.s.cur, back.s.zero, back.s.turn, back.turnMs, back.scores, back.s.players.map(p => [p.id, p.ms, p.used.length])], [11, 10, 7, 5000, { A: 3 }, [[10, 100, 0], [11, 200, 1]]]);
assert.deepEqual(back.s.log, [{ round: 1, turns: 9, ms: 700, by: { 10: 300, 11: 400 } }, ...Array(2).fill({ round: 1, turns: 0, ms: 0, by: { 10: 0, 11: 0 } })]);
const evil = fromSave({ s: { live: true, view: 'play', round: '<b>', cur: 'x', players: [{ id: '"><img>', color: 'nope', cards: ['<i>', 1, 1], ms: -5, name: {} }, { color: '__proto__', cards: [1, 2] }, null] } });
assert.deepEqual(evil.s.players.map(p => [p.id, p.cards, p.ms, p.name]), [[1, [1], 0, ''], [2, [2], 0, ''], [3, [], 0, '']]);
assert.equal(new Set(evil.s.players.map(p => p.color)).size, 3);
assert.deepEqual([evil.s.view, evil.s.round, evil.s.cur], ['setup', 1, null]);   // a player without a card: back to picking
assert.throws(() => fromSave({ s: {} }), /can't be read/);
console.log('ok');
