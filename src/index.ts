import { SuiClient, getFullnodeUrl } from '@mysten/sui.js/client';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

const network = (process.env.SUI_NETWORK || 'testnet') as 'testnet' | 'mainnet' | 'devnet' | 'localnet';

const client = new SuiClient({
  url: getFullnodeUrl(network)
});


const OBJECT_ID = process.env.SUI_OBJECT_ID!;
let lastValue: number | null = null;

async function readCounterAndSave() {
  try {
    const object = await client.getObject({
      id: OBJECT_ID,
      options: { showContent: true }
    });

    const fields = (object.data?.content as any)?.fields;
    const val = parseInt(fields.val);

    if (lastValue === null || val !== lastValue) {
      console.log(`[INFO] New value: ${val} — saving to database...`);
      await prisma.test_table.create({
        data: {
          number: val
        }
      });
      lastValue = val;
    } else {
      console.log(`[INFO] No change (val = ${val})`);
    }

  } catch (err) {
    console.error('[ERROR] Failed to fetch or save:', err);
  }
}

setInterval(readCounterAndSave, 5000);
