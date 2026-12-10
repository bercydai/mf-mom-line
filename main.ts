import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_LINE: string =
  "Don't tell me you ate—I just heard the kettle click, and instant noodles at 11 p.m. isn't dinner just because you cracked an egg in it.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  chmodSync(OUTPUT_DIR, 0o755);

  const outputPath: string = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
