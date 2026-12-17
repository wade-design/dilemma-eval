import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {validateArchive} from './web/dilemma-eval/replay.mjs';
import {seriesResults} from './web/dilemma-eval/results-data.mjs';
import {buildMoments} from './web/dilemma-eval/moments-data.mjs';

function readArchive(name) {
  const file = new URL('./web/dilemma-eval/' + name + '.json', import.meta.url);
  return validateArchive(JSON.parse(readFileSync(file, 'utf8')));
}

test('Both collections use ten seats without roster wallet addresses', () => {
  for (const name of ['games', 'practice']) {
    const archive = readArchive(name);
    assert.equal(archive.roster.length, 10);
    assert(archive.roster.every(seat => !('wallet_address' in seat)));
    assert(archive.games.length > 0);
  }
});

test('All five results are backed by completion receipts', () => {
  const series = readArchive('games');
  const {games} = seriesResults(series);
  assert.equal(games.length, 5);
  for (const game of games) {
    assert.match(game.receiptUrl, /^https:\/\/sepolia\.basescan\.org\/tx\/0x[0-9a-f]{64}$/i);
  }
  const altered = structuredClone(series);
  altered.games[0].transactions = [];
  assert.throws(() => seriesResults(altered));
});

test('The series contains 15 rounds and 47 replay frames', () => {
  const series = readArchive('games');
  assert.equal(series.games.reduce((n, game) => n + game.rounds.length, 0), 15);
  assert.equal(buildMoments(series).frames.length, 47);
});
