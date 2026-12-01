import fs from 'fs/promises';

async function main() {
  const args = process.argv.slice(2); 
  const [ day, challenge ] = args;

  if (!day || !challenge) {
    console.log('Usage: pnpm start <day> <challenge>')
    process.exit(1);
  }

  const filename = `./src/${day}-${challenge}.ts`;

  try {
    await fs.stat(filename);
  } catch (e: any) {
    if (e.code === 'ENOENT') {
      console.log('No such day/challenge');
      process.exit(1);
    } else {
      console.error(e);
    }
  }

  import(`./${day}-${challenge}.ts`)
}

main();