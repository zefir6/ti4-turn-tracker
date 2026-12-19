// node test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('index.html', import.meta.url), 'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const { turnOrder, nextUp, cardsEach, fromTi4score, sameGame, fmt } = new Function(src + ';return{turnOrder,nextUp,cardsEach,fromTi4score,sameGame,fmt}')();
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
console.log('ok');
