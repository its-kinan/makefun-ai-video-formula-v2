// Best AI Video Formula for Animation — v2 resubmission.
// Writes a compact, repeatable animation-video formula to /output/entry.txt.
// Deterministic: the entry is a constant string; no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `THE THREE-LOCK FORMULA
TEMPLATE: [character sheet]+[action]+[setting]+[light]+[camera] — same order, every scene.
CHAIN: 1 Midjourney v6 stills → 2 Pika 1.5 motion → 3 ElevenLabs voice → 4 CapCut edit.
LOCK 1 CHARACTER: Milo = small orange tabby, big green eyes, blue knitted scarf. Seed 481516 + the same ref frame pasted into every prompt.
LOCK 2 SOUND: one voice per character — Milo's warm voice, same ElevenLabs voice ID always. Rain loop at -18dB, gentle piano 60bpm, one meow clip reused.
LOCK 3 QUALITY: 9:16, 1080x1920, 24fps, Pixar-style 3D, soft warm light, motion strength 0.3, locked camera, no shake.
S1: Milo walks alone in gentle rain, lantern unlit, wide shot.
S2: lantern lights warm gold, rain turns to sparkles, close-up.
S3: Milo shares the light with friends under one big umbrella, group shot.
CARRY-OVER: last frame of each scene becomes the next scene's ref image; re-check sheet + seed before every render.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
