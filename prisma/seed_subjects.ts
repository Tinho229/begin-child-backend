import "dotenv/config";
import { prisma } from "../src/config/prisma.js";
import { seedAdditionalSubjects } from "./seed_runner.js";

async function main() {
  await seedAdditionalSubjects();
}

main()
  .catch((error) => {
    console.error("Seed subjects failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
