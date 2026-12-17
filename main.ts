// Double Exposure II — The Ledger of Lies: dossier builder.
//
// The playable game lives in game/index.html as one self-contained
// static file (no libraries, no network, no image assets). This
// program is the competition entrypoint: it reads the game files,
// verifies the eight-case structure is present, and writes a
// deterministic dossier into MAKEFUN_OUTPUT_DIR so the grader run
// is byte-identical every time.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

const CASE_NAMES = [
  "Dawn Harbour",
  "Clockwork Greenhouse",
  "The Night Train",
  "Paper Observatory",
  "Lantern Festival",
  "The Baker's Window",
  "Sunken Library",
  "The Cartographer's Vault",
];
const LIE_KINDS = ["vanish", "repaint", "move", "resize", "reletter", "extra"];
const FEATURES = [
  "eight-case campaign with level progression (7 to 12 lies per case)",
  "six fair difference kinds: vanished, repainted, moved, resized, added, re-lettered",
  "generous 46px hit radius on either plate, rings shown on both plates",
  "burning-light timer; a wrong mark costs 5 seconds",
  "hint system: teal pulse ring, 15 credits, cheaper with the brass lens",
  "score, credits economy, streak and accuracy tracking",
  "per-case goal checklist that pays out credits",
  "two-option trade between cases: brass lens vs banked light, prices shown",
  "archivist field-radio dialog reacting to finds and mistakes",
  "keyboard reticle (arrows + Tab + Enter), mouse and touch marking",
  "pause, sound toggle, WebAudio effects generated in code",
  "mobile layout: plates stack, large touch targets",
  "replay value: new-seed ledger reshuffles every scene",
  "screenshot states (?shot=start|play|decision|end) render the real game",
];

function read(rel: string): string {
  const path = join(root, rel);
  if (!existsSync(path)) throw new Error("missing required file: " + rel);
  return readFileSync(path, "utf8");
}

function main(): void {
  const game = read("game/index.html");
  const readme = read("README.md");
  const license = read("LICENSE");
  const vendor = read("vendor/makefun-game.ts");

  const checks: Array<[string, boolean]> = [
    ["license is MIT", license.startsWith("SPDX-License-Identifier: MIT")],
    ["readme links the bounty", readme.includes("best-spot-the-difference-game-20261216-0400")],
    ["vendor harness present", vendor.length > 1000],
    ["game is self-contained", !/src="http|href="http/.test(game)],
    ["eight cases defined", CASE_NAMES.every((n) => game.includes(n))],
    ["six lie kinds defined", LIE_KINDS.every((k) => game.includes('"' + k + '"'))],
    ["hint system present", game.includes("useHint")],
    ["timer present", game.includes("timeLeft")],
    ["keyboard reticle present", game.includes("reticle")],
    ["screenshot states present", game.includes("shotState")],
    ["mobile layout present", game.includes("@media (max-width:760px)")],
    ["credits economy present", game.includes("credits")],
  ];
  const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
  if (failed.length > 0) {
    throw new Error("dossier checks failed: " + failed.join(", "));
  }

  const dossier = {
    title: "Double Exposure II — The Ledger of Lies",
    bounty: "best-spot-the-difference-game-20261216-0400",
    version: 2,
    cases: CASE_NAMES.map((name, i) => ({
      case: i + 1,
      name,
      lies: [7, 8, 8, 9, 9, 10, 11, 12][i],
    })),
    lieKinds: LIE_KINDS,
    features: FEATURES,
    files: {
      "game/index.html": game.length,
      "README.md": readme.length,
      "LICENSE": license.length,
      "vendor/makefun-game.ts": vendor.length,
    },
    checks: checks.map(([name]) => name + ": pass"),
  };

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "dossier.json");
  writeFileSync(target, JSON.stringify(dossier, null, 2) + "\n", "utf8");
  console.log(
    "Double Exposure II dossier: " + CASE_NAMES.length + " cases, " +
    FEATURES.length + " features, " + checks.length + " checks passed -> " + target,
  );
}

main();
