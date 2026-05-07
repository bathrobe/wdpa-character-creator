/**
 * Parse Ink tags into a key-value object.
 * ["background: lab", "show: results"] → { background: "lab", show: "results" }
 */
export function parseTags(tags: string[]): Record<string, string> {
  const result: Record<string, string> = {};
  for (const tag of tags) {
    const separatorIndex = tag.indexOf(":");
    if (separatorIndex > -1) {
      const key = tag.slice(0, separatorIndex).trim();
      const value = tag.slice(separatorIndex + 1).trim();
      if (key && value) {
        result[key] = value;
      }
    }
  }
  return result;
}
