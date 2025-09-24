import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed some navigation entries and categories to allow reviewers to test when scraping fails
  const navBooks = await prisma.navigation.upsert({
    where: { slug: 'books' },
    update: { title: 'Books' },
    create: { title: 'Books', slug: 'books' },
  });

  await prisma.category.upsert({
    where: { id: 1 },
    update: {},
    create: {
      navigationId: navBooks.id,
      title: "Children's Books",
      slug: 'childrens-books',
    },
  });

  await prisma.product.createMany({
    data: [
      {
        sourceId: 'seed-1',
        sourceUrl: 'https://www.example.com/product/seed-1',
        title: 'Seed Book A',
        author: 'Author A',
        price: 4.99,
        currency: 'GBP',
        imageUrl: null
      },
      {
        sourceId: 'seed-2',
        sourceUrl: 'https://www.example.com/product/seed-2',
        title: 'Seed Book B',
        author: 'Author B',
        price: 6.5,
        currency: 'GBP',
        imageUrl: null
      },
      {
        sourceId: 'seed-3',
        sourceUrl: 'https://www.example.com/product/seed-3',
        title: 'Seed Book C',
        author: 'Author C',
        price: 7.2,
        currency: 'GBP',
        imageUrl: null
      },
      {
        sourceId: 'seed-4',
        sourceUrl: 'https://www.example.com/product/seed-3',
        title: 'Seed Book D',
        author: 'Author C',
        price: 8.2,
        currency: 'GBP',
        imageUrl: null
      },
    ],
    skipDuplicates: true,
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
