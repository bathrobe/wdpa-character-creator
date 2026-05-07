const DEFAULT_SAVE_KEY = "visual-novel-template-save";

export interface GameSave {
  inkState: string;
  background?: string;
  textHistory?: string[];
}

export function saveGame(
  inkState: string,
  background?: string,
  textHistory?: string[],
  saveKey = DEFAULT_SAVE_KEY
): void {
  const save: GameSave = { inkState, background, textHistory };
  localStorage.setItem(saveKey, JSON.stringify(save));
}

export function loadGame(saveKey = DEFAULT_SAVE_KEY): GameSave | null {
  const raw = localStorage.getItem(saveKey);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as GameSave;
  } catch {
    // Handle old format (raw ink state string) for backwards compatibility
    return { inkState: raw };
  }
}

export function hasSavedGame(saveKey = DEFAULT_SAVE_KEY): boolean {
  return localStorage.getItem(saveKey) !== null;
}

export function clearSave(saveKey = DEFAULT_SAVE_KEY): void {
  localStorage.removeItem(saveKey);
}
