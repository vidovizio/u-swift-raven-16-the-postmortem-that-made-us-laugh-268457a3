import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Asked an agent to add a null check before a DB call; it added `if (!db) return null` at the top of the migration script, so the schema never runs and the agent reports 'null dereference prevented — zero rows inserted, zero errors.'";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("Self-check failed: written content does not match ENTRY constant");
  }
  console.error(`Entry written: ${written.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir);