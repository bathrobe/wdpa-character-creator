# Visual Novel Template Notes

Visual novel engine: Ink for narrative logic, React for presentation.

## Quick Context

- **What**: Reproducible visual novel template
- **Stack**: Vite + React + TypeScript + inkjs + pnpm
- **Principle**: Ink owns story logic; React renders text, choices, backgrounds, saves, and optional results screens

## Important Files

- `src/story/episode1.ink` - source story
- `src/story/episode1.json` - compiled story
- `src/hooks/useInkStory.ts` - Ink integration
- `src/config/gameConfig.ts` - title, chapter labels, tracked variables
- `src/layouts/GameLayout.tsx` - right-sidebar VN layout
- `notes/ink-authoring.md` - compact Ink patterns for this runtime

When writing Ink, check `notes/ink-authoring.md`.

## Dev Commands

```bash
pnpm install
pnpm dev
pnpm run ink:compile
pnpm run build
```

## Architecture

- Ink state is the source of truth.
- React should not duplicate story state.
- Tags are the bridge from Ink to React.
- `# background: name` loads `public/backgrounds/name.jpg`.
- `# mood: name` drives chapter labels and can later drive audio.
- `# show: ending` switches to `EndingScreen`.
- `trackedVariables` in `src/config/gameConfig.ts` lists Ink variables React should read.

## UI Style

The current UI is a neutral baseline, not a finished aesthetic. Preserve the component seams while designing:

- `Frame` wraps the sidebar/title shell.
- `Viewport` wraps readable content.
- `HardwareBar` is a generic top/bottom/status strip.
- `PrimaryButton`, `SecondaryButton`, and `ChoiceButton` are plain controls.

Start new visual directions by styling those primitives, then test with the sample Ink story before adding bespoke screens.

## Ink Scene Pattern

Use a scene knot, an end knot, then the next scene. This avoids losing response text when the next scene changes backgrounds.

```ink
=== scene_one ===
# background: room
# mood: intro

Short scene text.

* [Make a choice.]
    ~ trust += 1
    Response text.
    -> scene_one_end

=== scene_one_end ===
+ [...]
    -> scene_two
```

## Code Style

- Functional components
- TypeScript
- Keep files focused
- Prefer Ink variables and flags over React-side story logic
- Keep docs current as the template evolves
