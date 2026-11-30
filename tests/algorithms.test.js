const assert = require('node:assert/strict');
const { mergeSortBySeverity, linearSearchById } = require('../algorithms.js');

const findings = [
  { id: 'V-1', severity: 'Low' },
  { id: 'V-2', severity: 'Critical' },
  { id: 'V-3', severity: 'High' },
];

assert.deepEqual(mergeSortBySeverity(findings).map(item => item.severity), ['Critical', 'High', 'Low']);
assert.equal(linearSearchById(findings, 'V-3').severity, 'High');
assert.equal(linearSearchById(findings, 'missing'), null);
console.log('VulnTrack algorithm checks passed.');
