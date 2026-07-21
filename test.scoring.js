const assert = require('node:assert/strict');
const { calculateScores, interpretation } = require('./test.js');

const answers = Object.fromEntries(Array.from({ length: 24 }, (_, index) => [`q${index + 1}`, String(index < 8 ? 5 : index < 16 ? 3 : 1)]));
assert.deepEqual(calculateScores(answers).map(({ total, percentage }) => ({ total, percentage })), [
    { total: 40, percentage: 100 },
    { total: 24, percentage: 60 },
    { total: 8, percentage: 20 }
]);
assert.equal(interpretation(80), 'Frecuencia alta en tu repertorio actual.');
console.log('Scoring check passed');
