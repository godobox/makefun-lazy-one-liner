// makefun-lazy-one-liner — writes the funniest lazy one-liner.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt and prints the joke.
// --check: regenerates the joke in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "I told myself I'd start exercising tomorrow, and I've been keeping that promise for three years.";

// The grader runs the program from a read-only working directory (/), with a
// writable output folder in MAKEFUN_OUTPUT_DIR. Write there when it is set so
// the run completes; locally (no env var) keep writing to the current folder.
const OUT_PATH = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "line.txt")
  : "line.txt";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync(OUT_PATH)) {
      console.log(`MISSING: ${OUT_PATH} not found`);
      process.exit(1);
    }
    const onDisk = readFileSync(OUT_PATH, "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const chars = LINE.length;
      const limit = 200;
      const within = chars <= limit ? "within" : "OVER";
      console.log(`OK: ${OUT_PATH} matches (${LINE.split("\n").length} line, ${chars} chars, ${within} ${limit}-char limit, sha256 ${hash})`);
      process.exit(chars <= limit ? 0 : 1);
    } else {
      console.log(`MISMATCH: ${OUT_PATH} differs from generated line`);
      process.exit(1);
    }
  }
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
