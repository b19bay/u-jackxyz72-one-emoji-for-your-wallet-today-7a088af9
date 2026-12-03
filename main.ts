// One Emoji for Your Wallet Today — make.fun entry
// Writes exactly one emoji to /output/entry.txt.
// Angle: the wallet mood in one glance — money with wings. Every trader
// reads it instantly: the cash left, and it did not say goodbye.
// It is the most painfully accurate single glyph for a wallet today:
// not a crash, not a moon — just the money, leaving.
// A single codepoint (U+1F4B8), no words, no second emoji, no punctuation.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line = "\u{1F4B8}";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (1 emoji)`);
