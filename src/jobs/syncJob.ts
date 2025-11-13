import prisma from '../db/prismaClient';
import { updateCounter } from '../sui/counterClient.js';

export async function syncJob() {
  try {
    const row = await prisma.test_table.findFirst({
      orderBy: { id: 'desc' },
    });

    if (!row) {
      console.log('⚠️ No data found in database.');
      return;
    }

    const number = row.number; // <-- aici e câmpul corect din DB
    console.log(`📦 Sending number ${number} to smart contract...`);

    await updateCounter(number);
  } catch (error) {
    console.error('❌ Sync job failed:', error);
  }
}
