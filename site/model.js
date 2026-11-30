export const checks = [
  { label: 'Counts the last item', input: ['mug','notebook'], expected: 2 },
  { label: 'Does not count whitespace', input: [' ',''], expected: 0 },
  { label: 'Handles an empty list', input: [], expected: 0 },
  { label: 'Counts an item before a trailing blank', input: ['mug',''], expected: 1 },
];

export function countPacked(items, includeLast, skipBlanks) {
  let count = 0;
  const end = Math.max(0, items.length - (includeLast ? 0 : 1));
  for (let i = 0; i < end; i++) {
    if (skipBlanks && !items[i].trim()) continue;
    count++;
  }
  return count;
}

export function runChecks(includeLast, skipBlanks) {
  return checks.map(({label, input, expected}) => {
    const actual = countPacked(input, includeLast, skipBlanks);
    return { label, actual, expected, passed: actual === expected };
  });
}
