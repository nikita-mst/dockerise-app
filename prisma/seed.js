const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { name: "Nikita", email: "nikita@test.com" },
      { name: "Rahul", email: "rahul@test.com" },
    ],
  });
}

main()
  .then(() => {
    console.log("Data seeded");
  })
  .catch(console.error)
  .finally(() => prisma.$disconnect());
