import "dotenv/config";
import { prisma } from "../src/config/prisma.js";
import { CM2_FRENCH_CURRICULUM, CLASS_LEVEL_CM2 } from "./seed_cm2_data.js";
import { seedCurriculum } from "./seed_runner.js";

async function main() {
  await seedCurriculum(CM2_FRENCH_CURRICULUM, CLASS_LEVEL_CM2);
}

main()
  .catch((error) => {
    console.error("Seed CM2 failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
