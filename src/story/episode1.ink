VAR trust = 0
VAR curiosity = 0

# background: none
# mood: intro

This is the first screen of the template story.

The image area is intentionally empty. Add art later by placing files in `public/backgrounds` and tagging scenes with `# background: file_name`.

* [Step toward the signal.]
    ~ curiosity += 1
    You follow the faint pulse through the dark.
    -> opening_end

* [Wait and listen.]
    ~ trust += 1
    You let the room speak first.
    -> opening_end

=== opening_end ===
+ [...]
    -> threshold

=== threshold ===
# background: none
# mood: threshold

A door waits where there was no door before.

The story can branch here. Ink variables can track anything: affinity, inventory, clue state, persona scoring, flags.

* [Open it.]
    ~ curiosity += 1
    The hinge gives without a sound.
    -> threshold_end

* [Knock.]
    ~ trust += 1
    Something on the other side knocks back.
    -> threshold_end

=== threshold_end ===
+ [...]
    -> template_ending

=== template_ending ===
# background: none
# mood: ending

This is a placeholder ending.

Replace it with your own final scene, or use `# show: ending` to hand control back to React for a custom results screen.

+ [Finish]
    -> show_template_ending

=== show_template_ending ===
# show: ending
-> END
