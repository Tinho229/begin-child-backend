import "dotenv/config";
import { prisma } from "../src/config/prisma.js";
import { CM1_FRENCH_CURRICULUM, CLASS_LEVEL_CM1 } from "./seed_cm1_data.js";
import { seedCurriculum } from "./seed_runner.js";

async function main() {
  await seedCurriculum(CM1_FRENCH_CURRICULUM, CLASS_LEVEL_CM1);
}

main()
  .catch((error) => {
    console.error("Seed CM1 failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
