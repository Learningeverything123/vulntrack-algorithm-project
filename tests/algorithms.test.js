const assert = require('node:assert/strict');
const { mergeSortBySeverity, linearSearchById } = require('../algorithms.js');

const findings = [
  { id: 'V-1', severity: 2 },
  { id: 'V-2', severity: 9 },
  { id: 'V-3', severity: 6 },
];

const sorted = mergeSortBySeverity(findings);
assert.deepEqual(sorted.sorted.map(item => item.severity), [9, 6, 2]);
assert.equal(linearSearchById(findings, 'V-3').index, 2);
assert.equal(linearSearchById(findings, 'missing').index, -1);
console.log('VulnTrack algorithm checks passed.');
