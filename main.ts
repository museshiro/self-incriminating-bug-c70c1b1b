import { mkdirSync, writeFileSync } from "node:fs";

// One self-incriminating bug-report subject line (90 characters).
// The reporter admits the cause in the final words: the ceiling fan.
const line =
  "Bug: my fitness watch logged 12,000 steps during my nap — I strapped it to the ceiling fan";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync("./output", { recursive: true });
  writeFileSync("./output/entry.txt", line + "\n", "utf8");
}
