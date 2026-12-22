import "dotenv/config";
import { prisma } from "../src/config/prisma.js";
import { CE2_FRENCH_CURRICULUM, CLASS_LEVEL_CE2 } from "./seed_ce2_data.js";
import { seedCurriculum } from "./seed_runner.js";

async function main() {
  await seedCurriculum(CE2_FRENCH_CURRICULUM, CLASS_LEVEL_CE2);
}

main()
  .catch((error) => {
    console.error("Seed CE2 failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
