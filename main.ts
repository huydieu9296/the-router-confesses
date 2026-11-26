// The Router Confesses — make.fun text bounty entry.
// The entry itself lives in entry.txt (one line, 124 characters — under the
// 200-character limit). The program reads it, validates it, writes it
// verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), and
// prints it to stdout, so the grader can check either channel.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const source = readFileSync(entryPath, "utf8");
const entry = source.trim();

const fail = (msg: string): never => {
  console.error(`error: ${msg}`);
  process.exit(1);
};

const lines = entry.split("\n");
if (lines.length !== 1)
  fail(`entry must be exactly one line, got ${lines.length}`);
if (entry.length < 1 || entry.length > 200)
  fail(`entry must be 1-200 chars, got ${entry.length}`);
if (!entry.startsWith("I confess"))
  fail(`entry must be a first-person confession, got: ${entry.slice(0, 40)}`);
if (!entry.includes("climax"))
  fail(`entry must keep the dropped-signal-at-the-climax angle`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
} catch (err) {
  fail(
    `failed to write ${outPath}: ${err instanceof Error ? err.message : String(err)}`,
  );
}
if (readFileSync(outPath, "utf8") !== source)
  fail(`${outPath} is not byte-identical to entry.txt`);

console.log(entry);
