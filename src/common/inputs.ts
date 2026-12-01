import fs from 'fs/promises';

export const getInput = (day: number, challenge: number): Promise<string> => {
  return fs.readFile(`inputs/${day}-${challenge}`).then(contents => contents.toString('utf-8'));
};