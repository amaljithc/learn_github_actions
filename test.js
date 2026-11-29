const assert = require('assert');
const { add, subtract } = require('./index');

assert.strictEqual(add(2, 3), 5, 'add(2, 3) should equal 5');
assert.strictEqual(add(-1, 1), 0, 'add(-1, 1) should equal 0');
assert.strictEqual(subtract(10, 4), 6, 'subtract(10, 4) should equal 6');

console.log('All tests passed!');
