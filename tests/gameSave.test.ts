import { beforeEach, describe, expect, it } from "vitest";
import { clearSave, hasSavedGame, loadGame, saveGame } from "../src/lib/gameSave";

const saveKey = "test-visual-novel-save";

function createLocalStorageMock(): Storage {
  const values = new Map<string, string>();

  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key: string) => values.get(key) ?? null,
    key: (index: number) => Array.from(values.keys())[index] ?? null,
    removeItem: (key: string) => values.delete(key),
    setItem: (key: string, value: string) => values.set(key, value),
  };
}

describe("gameSave", () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: createLocalStorageMock(),
    });
  });

  it("saves and loads Ink state with template metadata", () => {
    saveGame("ink-json", "forest_gate", ["Line one"], saveKey);

    expect(hasSavedGame(saveKey)).toBe(true);
    expect(loadGame(saveKey)).toEqual({
      inkState: "ink-json",
      background: "forest_gate",
      textHistory: ["Line one"],
    });
  });

  it("keeps different save keys isolated", () => {
    saveGame("first", undefined, undefined, "first-save");
    saveGame("second", undefined, undefined, "second-save");

    expect(loadGame("first-save")?.inkState).toBe("first");
    expect(loadGame("second-save")?.inkState).toBe("second");
  });

  it("loads legacy raw Ink state strings", () => {
    localStorage.setItem(saveKey, "legacy-state");

    expect(loadGame(saveKey)).toEqual({ inkState: "legacy-state" });
  });

  it("clears a save by key", () => {
    saveGame("ink-json", undefined, undefined, saveKey);

    clearSave(saveKey);

    expect(hasSavedGame(saveKey)).toBe(false);
  });
});
