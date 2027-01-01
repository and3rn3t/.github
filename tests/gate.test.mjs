import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

const gate = (results, event = 'workflow_dispatch') =>
  spawnSync('bash', ['tests/gate.sh'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      EVENT: event,
      RESULTS: JSON.stringify(Object.fromEntries(Object.entries(results).map(([job, result]) => [job, { result }]))),
    },
  }).status;

test('every job passed', () => assert.equal(gate({ codeql: 'success', stale: 'success' }), 0));
test('one job failed', () => assert.notEqual(gate({ codeql: 'success', stale: 'failure' }), 0));
test('one job was cancelled: it did not pass', () => assert.notEqual(gate({ codeql: 'cancelled', stale: 'success' }), 0));
test('the review of dependencies needs a pull request, so it is skipped without one', () =>
  assert.equal(gate({ codeql: 'success', 'dependency-review': 'skipped' }), 0));
test('in a pull request it has to run', () =>
  assert.notEqual(gate({ codeql: 'success', 'dependency-review': 'skipped' }, 'pull_request'), 0));
test('no other job may be skipped', () => assert.notEqual(gate({ codeql: 'skipped', 'dependency-review': 'skipped' }), 0));
test('no results at all is not a pass', () => assert.notEqual(gate({}), 0));
