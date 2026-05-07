# Ink Authoring Notes

Keep story logic in Ink and presentation behavior in React. Tags are the bridge.

## Scene Tags

Put tags at the top of a scene knot:

```ink
# background: forest_gate
# mood: chapter_one
```

- `# background: name` loads `public/backgrounds/name.jpg`.
- `# background: none` leaves the image area blank.
- `# mood: name` maps to `chapterLabels` in `src/config/gameConfig.ts` and can also cue music.
- `# show: ending` switches from Ink to the React ending screen.

## Scene Shape

Use a scene knot, an end knot, then the next scene. This gives the player a clean continue beat before a new background appears.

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

## Variables

Ink owns story state:

```ink
VAR trust = 0
VAR curiosity = 0
```

List variables React should display or inspect in `trackedVariables` inside `src/config/gameConfig.ts`.

## Prose Length

Keep scene intros short, usually 4-6 lines. Let scene art do visual work once a project has backgrounds.
