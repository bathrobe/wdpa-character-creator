interface GameConfig {
  title: string;
  subtitle: string;
  terminalLabel: string;
  version: string;
  copyright: string;
  saveKey: string;
  initialMusic?: string;
  choiceSfx?: string;
  transitionSfx?: string;
  chapterLabels: Record<string, string>;
  trackedVariables: string[];
  audio: AudioConfig;
}

interface AudioConfig {
  musicTracks: Record<string, string>;
  sfxTracks: Record<string, string>;
  musicVolume: number;
  sfxVolume: number;
  sfxVolumes?: Record<string, number>;
  crossfadeMs: number;
}

export const GAME_CONFIG: GameConfig = {
  title: "Visual Novel Template",
  subtitle: "Ink + React story shell",
  terminalLabel: "Story Terminal",
  version: "v0.1.0",
  copyright: "Template",
  saveKey: "visual-novel-template-save",
  initialMusic: undefined,
  choiceSfx: "click-soft",
  transitionSfx: "phase-transition",
  chapterLabels: {
    intro: "Intro",
    threshold: "Threshold",
    ending: "Ending",
  },
  trackedVariables: ["trust", "curiosity"],
  audio: {
    musicTracks: {
      // intro: "/audio/intro.mp3",
    },
    sfxTracks: {
      // "click-soft": "/sfx/click-soft.mp3",
      // "phase-transition": "/sfx/phase-transition.mp3",
    },
    musicVolume: 0.3,
    sfxVolume: 0.1,
    sfxVolumes: {
      "phase-transition": 0.4,
    },
    crossfadeMs: 800,
  },
};
