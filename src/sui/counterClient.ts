// import 'dotenv/config';
// import { SuiClient, getFullnodeUrl, Transaction, Ed25519Keypair, fromB64 } from '@mysten/sui';

// // Variabile din .env
// const PRIVATE_KEY = process.env.SUI_PRIVATE_KEY!;
// const PACKAGE_ID = process.env.SUI_PACKAGE_ID!;
// const COUNTER_ID = process.env.SUI_COUNTER_ID!;
// const NETWORK = process.env.SUI_NETWORK || 'devnet';

// // Inițializează conexiunea
// const client = new SuiClient({ url: getFullnodeUrl(NETWORK) });
// const keypair = Ed25519Keypair.fromSecretKey(fromB64(PRIVATE_KEY).slice(1));

// // Funcția care trimite valoarea
// export async function updateCounter(value: number) {
//   try {
//     console.log(`Trimit valoarea ${value} către contract...`);

//     const tx = new Transaction();
//     tx.moveCall({
//       target: `${PACKAGE_ID}::counter::add_value`,
//       arguments: [tx.object(COUNTER_ID), tx.pure.u64(value)],
//     });

//     const result = await client.signAndExecuteTransaction({
//       signer: keypair,
//       transaction: tx,
//     });

//     console.log('Tranzacție reușită!', result);
//   } catch (err) {
//     console.error('Eroare la trimiterea valorii:', err);
//   }
// }


import 'dotenv/config';
import { SuiClient, getFullnodeUrl } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';

// Variabile din .env
const PRIVATE_KEY = process.env.SUI_PRIVATE_KEY!;
const PACKAGE_ID = process.env.SUI_PACKAGE_ID!;
const COUNTER_ID = process.env.SUI_COUNTER_ID!;
const NETWORK = (process.env.SUI_NETWORK || 'devnet') as 'mainnet' | 'testnet' | 'devnet';

// Inițializează conexiunea
const client = new SuiClient({ url: getFullnodeUrl(NETWORK) });

// Creează keypair din private key
// Acceptă mai multe formate de private key
function getKeypair(): Ed25519Keypair {
  try {
    // Încearcă din seed phrase
    if (PRIVATE_KEY.includes(' ')) {
      return Ed25519Keypair.deriveKeypair(PRIVATE_KEY);
    }
    
    // Încearcă din format base64/hex
    // Elimină prefix-ul "suiprivkey1q" dacă există
    const cleanKey = PRIVATE_KEY.replace(/^suiprivkey1q/, '');
    
    // Decodifică base64
    const decoded = Buffer.from(cleanKey, 'base64');
    
    // Private key-ul trebuie să aibă 32 bytes (fără flag byte)
    const keyBytes = decoded.length === 33 ? decoded.slice(1) : decoded;
    
    return Ed25519Keypair.fromSecretKey(keyBytes);
  } catch (error) {
    console.error('❌ Eroare la parsarea private key-ului:', error);
    console.log('💡 Asigură-te că PRIVATE_KEY este în format corect (base64 sau seed phrase)');
    throw error;
  }
}

const keypair = getKeypair();

// Funcția care citește valoarea curentă din contract
export async function getCounterValue(): Promise<number> {
  try {
    const object = await client.getObject({
      id: COUNTER_ID,
      options: { showContent: true },
    });

    if (object.data?.content && 'fields' in object.data.content) {
      const value = (object.data.content.fields as any).value;
      console.log(`📊 Valoare curentă din contract: ${value}`);
      return Number(value);
    }
    
    throw new Error('Nu s-a putut citi valoarea din contract');
  } catch (err) {
    console.error('❌ Eroare la citirea valorii:', err);
    throw err;
  }
}

// Funcția care trimite valoarea
export async function updateCounter(value: number) {
  try {
    console.log(`📤 Trimit valoarea ${value} către contract...`);

    const tx = new Transaction();
    tx.moveCall({
      target: `${PACKAGE_ID}::counter::add_value`,
      arguments: [tx.object(COUNTER_ID), tx.pure.u64(value)],
    });

    const result = await client.signAndExecuteTransaction({
      signer: keypair,
      transaction: tx,
      options: {
        showEffects: true,
        showObjectChanges: true,
      },
    });

    console.log('✅ Tranzacție reușită!');
    console.log(`   Digest: ${result.digest}`);
    console.log(`   Status: ${result.effects?.status.status}`);
    
    return result;
  } catch (err) {
    console.error('❌ Eroare la trimiterea valorii:', err);
    throw err;
  }
}

// Helper pentru a obține adresa wallet-ului
export function getWalletAddress(): string {
  return keypair.getPublicKey().toSuiAddress();
}

// Log pentru debugging
console.log(`🔑 Wallet address: ${getWalletAddress()}`);
console.log(`🌐 Network: ${NETWORK}`);
console.log(`📦 Package ID: ${PACKAGE_ID}`);
console.log(`🎯 Counter ID: ${COUNTER_ID}`);