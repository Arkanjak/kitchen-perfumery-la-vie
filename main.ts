import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Kitchen Perfumery: La Vie Est Belle-Inspired (original, from public notes only) — 30.0g batch. Sweet fruity sparkle over powdery iris-jasmine, warm praline-vanilla drydown.
Top: blackcurrant oil 0.6g, pear oil 0.7g.
Heart: iris oil 0.8g, jasmine oil 0.7g, orange blossom oil 0.6g.
Base: praline accord 0.9g, vanilla oil 0.8g, patchouli oil 0.4g, tonka bean oil 0.5g.
Carrier: perfumer's alcohol 24.0g. Total: 30.0g (6.0g oils = 20%).
1. Tare a clean glass bottle on kitchen scale.
2. Weigh in base, heart, then top oils; swirl gently.
3. Add alcohol slowly, cap, shake 30 seconds until clear.
4. Macerate cool/dark 2 weeks; shake briefly daily in week one.
5. Rest 2 days, then pour into a clean atomizer.
Safety: patch-test inside your elbow for 24 hours; stop if irritation occurs.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  const fallbackDir = join(process.cwd(), "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), entry, "utf8");
}
