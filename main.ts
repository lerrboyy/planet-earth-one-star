import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line, one-star review of Planet Earth.
// Three beats, escalating: the air is free, the water costs money,
// and checkout is death.
const LINE =
  "Beautiful planet, but the air is free, the water costs money, and checkout is death. 1 star.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function guard(line) {
  const nonWhitespace = line.replace(/\s/g, "");
  if (nonWhitespace.length < 1 || line.length > 159) {
    throw new Error(
      `entry must be 1-159 characters, got ${line.length} characters (${nonWhitespace.length} non-whitespace)`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function clearOutputDirContents(dir) {
  // Clear only the CONTENTS of /output. Never remove /output itself:
  // it is the grader's mount point.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

guard(LINE);
clearOutputDirContents(OUT_DIR);
writeFileSync(OUT_FILE, LINE, "utf8");

// Read back and verify byte-for-byte before finishing.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error(
    `verification failed: /output/entry.txt differs from the entry line`,
  );
}

console.log(
  `wrote ${LINE.length} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to ${OUT_FILE}`,
);
