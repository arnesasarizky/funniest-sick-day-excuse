import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 200 characters: a funny reason to call in sick.
// Beats: back goes out on a laundry basket (a real, physical mishap),
// flat on the bathroom floor, phone at 4% (one concrete number),
// and the cat sitting on the chest like a tiny nurse — the laugh
// lands on the last image, and it reads like a real text to a boss.
const LINE =
  "Sorry, can't come in — my back went out lifting the laundry basket and now I'm flat on the bathroom floor, phone at 4%, cat sitting on my chest like a tiny nurse.";

mkdirSync("/output", { recursive: true });

// Self-gate: the bounty only judges entry.txt when it is 1–200
// characters of non-blank UTF-8 on a single line, so refuse to
// write anything that would fail the gate instead of emitting it.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
