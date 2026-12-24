// BotArena entry builder (Node 22, no dependencies).
// Writes game/, screenshots/ and dossier.json to /output as the kit requires.
// Run: node --experimental-strip-types main.ts   (or via the make.fun kit)
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });

cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const dossier = {
  title: "BotArena — replayable duel arena for autonomous bots",
  discipline: "sealed-bid delivery orders",
  features: [
    "live duel with play/pause/step",
    "deterministic replay from seed with duel-log hash",
    "round-robin leaderboard",
    "version comparison on identical seeds",
    "developer page with bot interface and JSON export/import",
  ],
  bots: ["Sprint", "Marge", "Taktik", "Taktik v2", "Zufall-fix"],
  entry: "game/index.html",
  license: "MIT",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("BotArena written to", out);
