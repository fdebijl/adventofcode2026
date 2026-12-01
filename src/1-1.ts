import { getInput } from './common/inputs.ts';

const input = await getInput(1, 1);
const values = input.split('\n').filter(Boolean).map(Number);

const map = values.reduce((previous, current) => {
  const value = isNaN(previous[current]) ? 1 : previous[current] + 1;
  previous[current] = value;
  return previous;
}, {} as Record<number, number>);

const orderedMap = Object.entries(map).sort((a, b) => {
  return b[1] - a[1];
});

console.log(Number(orderedMap[0][0]) * Number(orderedMap[1][0]) * Number(orderedMap[2][0]));
