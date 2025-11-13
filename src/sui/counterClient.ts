import { SuiClient, getFullnodeUrl } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import 'dotenv/config';

const PRIVATE_KEY = process.env.SUI_PRIVATE_KEY!;
const PACKAGE_ID = process.env.SUI_PACKAGE_ID!;
const COUNTER_ID = process.env.SUI_COUNTER_ID!;
const NETWORK = (process.env.SUI_NETWORK || 'devnet') as 'devnet' | 'testnet' | 'mainnet';

const client = new SuiClient({ url: getFullnodeUrl(NETWORK) });

function getKeypair(): Ed25519Keypair {
  const cleanKey = PRIVATE_KEY.replace(/^suiprivkey1q/, '');
  const decoded = Buffer.from(cleanKey, 'base64');
  const keyBytes = decoded.length === 33 ? decoded.slice(1) : decoded;
  return Ed25519Keypair.fromSecretKey(keyBytes);
}

const keypair = getKeypair();

export async function updateCounter(value: number) {
  const tx = new Transaction();
  tx.moveCall({
    target: `${PACKAGE_ID}::counter::add_value`,
    arguments: [tx.object(COUNTER_ID), tx.pure.u64(value)],
  });

  const result = await client.signAndExecuteTransaction({
    signer: keypair,
    transaction: tx,
    options: { showEffects: true },
  });

  console.log('Transaction sent:', result.digest);
}

export async function getCounterValue(): Promise<number> {
  const object = await client.getObject({
    id: COUNTER_ID,
    options: { showContent: true },
  });

  if (object.data?.content && 'fields' in object.data.content) {
    return Number((object.data.content.fields as any).val);
  }

  throw new Error('Could not read the value from Counter');
}

export function getWalletAddress(): string {
  return keypair.getPublicKey().toSuiAddress();
}
