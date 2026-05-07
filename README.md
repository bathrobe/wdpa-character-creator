# Visual Novel Template

Ink narrative runtime plus a React presentation shell with a right-sidebar visual novel layout.

## What It Includes

- Ink story playback through `inkjs`
- `# background:` tags for scene art
- `# mood:` tags for chapter labels and optional music cues
- `# show: ending` to switch from Ink into a React ending/results screen
- Save/load through `localStorage`
- Generic Ink variable tracking for future persona, inventory, affinity, or exam systems
- A small placeholder story in `src/story/episode1.ink`

## Commands

```bash
pnpm install
pnpm dev
pnpm run ink:compile
pnpm run build
```

## Project Map

- `src/story/episode1.ink` - author the story here
- `src/story/episode1.json` - compiled Ink consumed by React
- `src/hooks/useInkStory.ts` - Ink runtime wrapper
- `src/layouts/GameLayout.tsx` - scene area plus right sidebar
- `src/components/GameView.tsx` - story text, choices, continue affordance
- `src/components/EndingScreen.tsx` - placeholder React ending/results screen
- `src/config/gameConfig.ts` - title text, labels, and tracked Ink variables
- `public/backgrounds` - scene art loaded by `# background:` tags
- `public/audio` and `public/sfx` - optional audio assets mapped in config
- `notes/ink-authoring.md` - compact Ink patterns for this runtime

## UI Baseline

The template is intentionally plain. It keeps the layout structure but avoids a committed visual identity:

- neutral system fonts
- white surfaces
- simple gray borders
- one dark primary button
- no generated art, gradients, decorative frames, or branded palette

Treat the current UI as scaffolding, not a style direction.

## Designing A New UI

Use a separate design pass for each project:

1. Define the story's interface metaphor. Examples: field notebook, security terminal, theater program, phone chat, archive viewer.
2. Pick constraints before decoration: reading density, sidebar width, button style, mobile behavior, title-screen structure.
3. Build a tiny style spike using the existing primitives: `Frame`, `Viewport`, `HardwareBar`, buttons, and `NarrativeText`.
4. Test it with the sample story first. Long choice labels and multi-paragraph scenes should still feel readable.
5. Only then add project-specific assets, typography, motion, and color.

Keep reusable layout behavior in components. Put project-specific mood in styling, config, and assets.

## Ink Tags

Use tags at the top of a scene knot:

```ink
# background: forest_gate
# mood: chapter_one
```

`# background: forest_gate` loads `public/backgrounds/forest_gate.jpg`. Use `# background: none` for a blank scene area.

`# mood: chapter_one` maps to a chapter label in `src/config/gameConfig.ts`. If you later add audio paths in `src/hooks/useAudio.ts`, the same mood value can cue music.

Use this tag to leave Ink and render the React ending screen:

```ink
# show: ending
```

## Tracking Variables

Ink owns story state. Define variables in Ink:

```ink
VAR trust = 0
VAR curiosity = 0
```

Then list the variables you want React to read in `src/config/gameConfig.ts`:

```ts
trackedVariables: ["trust", "curiosity"],
```

The template ending displays those values. A future persona exam or results screen can reuse the same `variables.getVariable(name)` path without changing the story runtime.

## Starting A New Project

1. Update `package.json`, `index.html`, and `src/config/gameConfig.ts`.
2. Replace `src/story/episode1.ink` and keep story-owned state in Ink `VAR` declarations.
3. Add every Ink variable React should read to `trackedVariables` in `src/config/gameConfig.ts`.
4. Add backgrounds, music, and SFX under `public`.
5. Restyle the reusable primitives before adding bespoke screens.
6. Run the full verification pass:

```bash
pnpm run ink:compile
pnpm run test
pnpm run lint
pnpm run build
```

Before shipping, check new game, continue, choices, scene changes, mute, ending, reset, and mobile/desktop viewports.
