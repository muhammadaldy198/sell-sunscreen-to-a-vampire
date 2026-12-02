import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// One line that sells daylight back to a vampire with a social life.
const line = "Vampire, SPF 50: your donor does 6 a.m. CrossFit, the farmers market stocks O-negative, and both think you ghosted them.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
