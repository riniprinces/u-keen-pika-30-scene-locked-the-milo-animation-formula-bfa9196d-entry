import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula.
// A prompt template + workflow a studio can run without asking a question.
// [LOCK] is defined once and pasted verbatim into every scene, so Milo's
// design, proportions, sound and look stay identical from first frame to last.
const LOCK =
  "Milo, small ginger cat, cream belly, amber eyes, pink nose, round ears, stub tail";

const LINES = [
  "MILO ANIMATION FORMULA",
  `LOCK: ${LOCK}; same design in every scene. Template: [LOCK] + [SCENE: action, place, light, camera] + [STYLE: soft 2D, warm orange vs cool blue rain, rim light, 24fps, 1080p, seed 42].`,
  "S1 Rainy street: Milo [LOCK] shelters under an awning, rain streaks, slow dolly-in, cold blue light, puddle reflections.",
  "S2 Finds lantern: Milo [LOCK] paws a glowing paper lantern, warm amber spill, close-up, rain softens.",
  "S3 Lantern's glow: Milo [LOCK] carries the lantern home, streets turn gold, wide shot, glow pulses.",
  "SOUND (all scenes): rain loop -18dB, lantern hum 220Hz -24dB, soft piano, no dialogue, gentle narrator whisper.",
  "TOOLS: video gen (Runway/Kling), Topaz upscale, DaVinci grade, Audacity mix.",
  "WORKFLOW: 1 lock character sheet + seed 42; 2 storyboard 3 scenes; 3 generate 24fps 1080p, steps 30, CFG 7; 4 upscale + denoise; 5 mix stems; 6 QC design, seed, sound per scene; fix, re-render.",
];

const FORMULA = LINES.join("\n");
const chars = [...FORMULA].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${chars} chars)`);
