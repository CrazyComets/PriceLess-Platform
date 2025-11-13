import { syncJob } from './jobs/syncJob';

async function main() {
  console.log('🚀 Pornesc jobul de sincronizare automată...');
  await syncJob();
  setInterval(syncJob, 1_000); // rulează la fiecare 10 secunde
}

main();
