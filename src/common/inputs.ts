import fs from 'fs/promises';

export const getInput = async (day: number, challenge: number): Promise<string> => fs.readFile(`inputs/${day}-${challenge}`).then(contents => contents.toString('utf-8'));
