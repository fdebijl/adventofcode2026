import { getInput } from './common/inputs.ts';

const input = await getInput(1, 1);
const values = input.split('\n').filter(Boolean).map(Number);

const map = values.reduce((previous, current) => {
  const value = isNaN(previous[current]) ? 1 : previous[current] + 1;
  previous[current] = value;
  return previous;
}, {} as Record<string, number>);

const ascendingOrderedMap = Object.entries(map).sort((a, b) => {
  return a[1] - b[1];
});

const bottomThree = [
  ascendingOrderedMap[0][0],
  ascendingOrderedMap[1][0],
  ascendingOrderedMap[2][0],
].map(Number);

console.log('Product of the bottom three IDs:');
console.log(bottomThree[0] * bottomThree[1] * bottomThree[2]);
