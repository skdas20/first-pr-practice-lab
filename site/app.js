import { $, download } from './shared.js';
import { runChecks } from './model.js';

const loop = $('loop');
const blanks = $('blanks');
const output = $('summary');
const results = $('results');
const exportButton = $('export');

function showCode() {
  const limit = loop.value === 'inclusive' ? 'items.length' : 'items.length - 1';
  const guard = blanks.value === 'skip' ? '\n    if (!items[i].trim()) continue;' : '';
  $('code').textContent = `function countPacked(items) {
  let count = 0;
  for (let i = 0; i < ${limit}; i++) {${guard}
    count++;
  }
  return count;
}`;
  results.replaceChildren();
  output.textContent = 'Run tests to see results.';
  exportButton.disabled = true;
}

for (const control of [loop, blanks]) control.addEventListener('change', showCode);
$('reset').addEventListener('click', () => { loop.selectedIndex = 0; blanks.selectedIndex = 0; showCode(); });
$('run').addEventListener('click', () => {
  const tests = runChecks(loop.value === 'inclusive', blanks.value === 'skip');
  const passed = tests.filter((check) => check.passed).length;
  for (const check of tests) {
    const item = document.createElement('li');
    item.textContent = `${check.passed ? 'Pass' : 'Fail'}: ${check.label} (expected ${check.expected}, got ${check.actual})`;
    if (check === tests[0]) results.replaceChildren();
    results.append(item);
  }
  output.textContent = `${passed} of ${tests.length} checks passed.`;
  exportButton.disabled = passed !== tests.length;
});
exportButton.addEventListener('click', () => {
  const credit = $('show-credit').checked ? '\nBuilt with first-pr-practice-lab by skdas20.\n' : '';
  download('pr-notes.md', '# Fix packing list count\n\n## Before\nDescribe the two observed failures.\n\n## Changes\nExplain your boundary and blank-entry fixes.\n\n## Verification\nFour exercise checks passed. Describe the cases you verified.\n' + credit);
});
showCode();
