import { getInput } from './common/inputs.ts';

const input = await getInput(1, 1);
const values = input.split('\n').filter(Boolean).map(Number);

const map = values.reduce((previous, current) => {
  const value = isNaN(previous[current]) ? 1 : previous[current] + 1;
  previous[current] = value;
  return previous;
}, {} as Record<string, number>);

const descendingOrderedMap = Object.entries(map).sort((a, b) => {
  return b[1] - a[1];
});

const topThree = [
  descendingOrderedMap[0][0],
  descendingOrderedMap[1][0],
  descendingOrderedMap[2][0],
].map(Number);

console.log('Product of the top three IDs:');
console.log(topThree[0] * topThree[1] * topThree[2]);
