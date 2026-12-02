import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult: funny, painfully
// honest, and specific — bills, rent, and the free trial ending.
const entry =
  "One star: adulthood charges rent just for existing, bills you monthly, and the free trial ended at eighteen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
