import { describe, expect, it } from "vitest";
import { parseTags } from "../src/lib/tags";

describe("parseTags", () => {
  it("parses Ink tags into key-value pairs", () => {
    expect(parseTags(["background: forest_gate", "mood: chapter_one"])).toEqual({
      background: "forest_gate",
      mood: "chapter_one",
    });
  });

  it("preserves colons inside values", () => {
    expect(parseTags(["caption: 10:30 PM: the gate opens"])).toEqual({
      caption: "10:30 PM: the gate opens",
    });
  });

  it("ignores malformed tags", () => {
    expect(parseTags(["standalone", ": missing-key", "missing-value: "])).toEqual({});
  });
});
