export const PALETTE = {
  background: "#f7f7f5",
  surface: "#ffffff",
  surfaceMuted: "#f1f1ef",
  border: "#d8d8d3",
  text: "#1f2328",
  textMuted: "#666d76",
  accent: "#2f5f9f",
  accentText: "#ffffff",
} as const;

export type PaletteColor = keyof typeof PALETTE;

