import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();

async function main() {
  const result = await prisma.test_table.findMany();
  console.log('Rows in DB:', result);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
