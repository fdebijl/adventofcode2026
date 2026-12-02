import { getInput } from './common/inputs.ts';

const input = await getInput(2, 1);

type Instruction = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
type Distance = number

const instructions: Instruction[] = ['r', 'o', 'y', 'g', 'b', 'v'];
const distances: Record<Instruction, Record<Instruction, Distance>> = {
  r: {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
  },
  o: {
    r: 5,
    o: 6,
    y: 1,
    g: 2,
    b: 3,
    v: 4
  },
  y: {
    r: 4,
    o: 5,
    y: 6,
    g: 1,
    b: 2,
    v: 3
  },
  g: {
    r: 3,
    o: 4,
    y: 5,
    g: 6,
    b: 1,
    v: 2
  },
  b: {
    r: 2,
    o: 3,
    y: 4,
    g: 5,
    b: 6,
    v: 1
  },
  v: {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6
  },
};

// My input doesn't include 'g', so the instructions are not guaranteed to incluse all colors
// We also sort it in the 'roygbv' order so we can use it for determining the furthest next valid instruction
const possibleInstructions = [...new Set(input.trim().split(''))] as Instruction[];
possibleInstructions.sort((a, b) => {
  if (a === 'r') {
    return -1;
  }

  if (b === 'r') {
    return 1;
  }

  return instructions.indexOf(a) - instructions.indexOf(b);
});

const getFurthestNextInstruction = (instruction: Instruction): Instruction => {
  const indexOfThisInstruction = possibleInstructions.indexOf(instruction);

  if (indexOfThisInstruction === 0) {
    return 'v';
  } else {
    return possibleInstructions[indexOfThisInstruction - 1] as Instruction;
  }
}

console.log(`Using possibleInstructions ${possibleInstructions}`);

let lastInstruction;
const instructionOrder: Instruction[] = [];
for (const instruction of possibleInstructions) {
  if (!lastInstruction) {
    instructionOrder.push(instruction);
    lastInstruction = instruction;
  } else {
    const nextInstruction = getFurthestNextInstruction(lastInstruction);
    instructionOrder.push(nextInstruction);
    lastInstruction = nextInstruction;
  }
}

console.log(`Using instructionOrder ${instructionOrder}`);

// Simple approach: just walk the instructions again, but sorted to our instructionOrder we calculated above
let total = 0;

(input.trim().split('') as Instruction[]).sort((a: Instruction, b: Instruction) => {
  return instructionOrder.indexOf(a) - instructionOrder.indexOf(b);
}).reduce((prevInstruction: Instruction, currInstruction: Instruction) => {
  total += distances[prevInstruction][currInstruction];
  return currInstruction;
}, 'r');

console.log(`Total: ${total}`);
