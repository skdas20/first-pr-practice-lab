import {test} from 'node:test';
import assert from 'node:assert/strict';
import {countPacked, runChecks} from '../site/model.js';

test('each incomplete patch leaves a regression', () => {
  for (const pair of [[false,false],[false,true],[true,false]]) {
    assert.ok(runChecks(...pair).some((check) => !check.passed));
  }
});

test('full patch counts a nonblank final item and skips whitespace', () => {
  assert.ok(runChecks(true,true).every((check) => check.passed));
  assert.equal(countPacked([' ', 'mug'], true, true), 1);
});
