const test = require('node:test');
const assert = require('node:assert');
const { lineIntersect } = require('./');

test('two diagonals meet in the middle', () => {
  const a = { type: 'Feature', properties: { name: 'a' }, geometry: { type: 'LineString', coordinates: [[0, 0], [2, 2]] } };
  const b = { type: 'Feature', properties: { name: 'b' }, geometry: { type: 'LineString', coordinates: [[0, 2], [2, 0]] } };
  const out = lineIntersect(a, b);
  assert.equal(out.features.length, 1);
  assert.deepEqual(out.features[0].geometry.coordinates, [1, 1]);
  assert.deepEqual(out.features[0].properties, {});
});
