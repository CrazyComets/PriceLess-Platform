import prisma from '../db/prismaClient';
import { updateCounter } from '../sui/counterClient';

let lastSeenId = 0;

export async function syncJob() {
  try {
    const row = await prisma.test_table.findFirst({
      orderBy: { id: 'desc' },
    });

    if (!row) {
      console.log('No data found in database.');
      return;
    }

    if (row.id === lastSeenId) {
      console.log('No new updates.');
      return;
    }

    lastSeenId = row.id;
    console.log(`Sending number ${row.number} to smart contract...`);
    await updateCounter(row.number);
  } catch (error) {
    console.error('Error in syncJob:', error);
  }
}
