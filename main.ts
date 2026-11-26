// u-0xkianno-one-word-first-thought-106abaf8 — "One Word, First Thought"
// single word, vivid and surprising. One original line, written for this competition.
// Node 22 program, standard library only, no network, no clocks,
// no randomness: the output is fully determined by the code below.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Defenestration";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
