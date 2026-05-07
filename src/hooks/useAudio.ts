import { useRef, useCallback, useEffect, useState } from "react";

export type MusicTrack = string;
export type SfxTrack = string;

export interface AudioSettings {
  musicTracks: Record<string, string>;
  sfxTracks: Record<string, string>;
  musicVolume: number;
  sfxVolume: number;
  sfxVolumes?: Record<string, number>;
  crossfadeMs: number;
}

export interface UseAudioReturn {
  playMusic: (track: MusicTrack) => void;
  fadeOutMusic: () => Promise<void>;
  stopMusic: () => void;
  playSfx: (name: SfxTrack) => Promise<void>;
  preload: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SFX_POOL_SIZE = 4;

export function useAudio(settings: AudioSettings): UseAudioReturn {
  const musicRefs = useRef<Map<MusicTrack, HTMLAudioElement>>(new Map());
  const sfxPoolRefs = useRef<Map<SfxTrack, HTMLAudioElement[]>>(new Map());
  const sfxPoolIndex = useRef<Map<SfxTrack, number>>(new Map());
  const currentTrackRef = useRef<MusicTrack | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);

  const getOrCreateMusic = useCallback((track: MusicTrack): HTMLAudioElement | null => {
    const src = settings.musicTracks[track];
    if (!src) return null;

    let audio = musicRefs.current.get(track);
    if (!audio) {
      audio = new Audio(src);
      audio.loop = true;
      audio.volume = 0;
      musicRefs.current.set(track, audio);
    }
    return audio;
  }, [settings.musicTracks]);

  const getNextSfxFromPool = useCallback((name: SfxTrack): HTMLAudioElement | null => {
    const src = settings.sfxTracks[name];
    if (!src) return null;

    let pool = sfxPoolRefs.current.get(name);
    if (!pool) {
      pool = Array.from({ length: SFX_POOL_SIZE }, () => {
        const audio = new Audio(src);
        audio.volume = settings.sfxVolumes?.[name] ?? settings.sfxVolume;
        return audio;
      });
      sfxPoolRefs.current.set(name, pool);
      sfxPoolIndex.current.set(name, 0);
    }

    const currentIndex = sfxPoolIndex.current.get(name) ?? 0;
    const audio = pool[currentIndex];
    sfxPoolIndex.current.set(name, (currentIndex + 1) % SFX_POOL_SIZE);
    return audio;
  }, [settings.sfxTracks, settings.sfxVolume, settings.sfxVolumes]);

  const preload = useCallback(() => {
    Object.keys(settings.musicTracks).forEach(getOrCreateMusic);
    Object.keys(settings.sfxTracks).forEach(getNextSfxFromPool);
  }, [getOrCreateMusic, getNextSfxFromPool, settings.musicTracks, settings.sfxTracks]);

  const fadeOutMusic = useCallback((): Promise<void> => {
    return new Promise((resolve) => {
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }

      const current = currentTrackRef.current;
      if (!current) {
        resolve();
        return;
      }

      const audio = musicRefs.current.get(current);
      if (!audio || audio.volume === 0) {
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
        currentTrackRef.current = null;
        resolve();
        return;
      }

      const steps = 20;
      const stepMs = settings.crossfadeMs / steps;
      let step = 0;
      const startVolume = audio.volume;

      fadeIntervalRef.current = window.setInterval(() => {
        step++;
        const progress = step / steps;
        audio.volume = Math.max(0, startVolume * (1 - progress));

        if (step >= steps) {
          if (fadeIntervalRef.current) {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
          audio.pause();
          audio.currentTime = 0;
          currentTrackRef.current = null;
          resolve();
        }
      }, stepMs);
    });
  }, [settings.crossfadeMs]);

  const playMusic = useCallback(
    (track: MusicTrack) => {
      if (currentTrackRef.current === track) return;

      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }

      const oldTrack = currentTrackRef.current;
      if (oldTrack) {
        const oldAudio = musicRefs.current.get(oldTrack);
        if (oldAudio) {
          oldAudio.pause();
          oldAudio.currentTime = 0;
          oldAudio.volume = 0;
        }
      }

      const newAudio = getOrCreateMusic(track);
      if (!newAudio) {
        currentTrackRef.current = null;
        return;
      }

      currentTrackRef.current = track;
      newAudio.volume = 0;
      newAudio.currentTime = 0;
      newAudio.play().catch(() => undefined);

      const steps = 25;
      const stepMs = settings.crossfadeMs / steps;
      let step = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        step++;
        const progress = step / steps;
        newAudio.volume = isMutedRef.current ? 0 : progress * settings.musicVolume;

        if (step >= steps && fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      }, stepMs);
    },
    [getOrCreateMusic, settings.crossfadeMs, settings.musicVolume]
  );

  const stopMusic = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    const current = currentTrackRef.current;
    if (current) {
      const audio = musicRefs.current.get(current);
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = 0;
      }
    }
    currentTrackRef.current = null;
  }, []);

  const playSfx = useCallback(
    (name: SfxTrack): Promise<void> => {
      if (isMutedRef.current) return Promise.resolve();

      const audio = getNextSfxFromPool(name);
      if (!audio) return Promise.resolve();

      audio.pause();
      audio.currentTime = 0;

      return new Promise((resolve) => {
        const handleEnded = () => {
          audio.removeEventListener("ended", handleEnded);
          resolve();
        };
        audio.addEventListener("ended", handleEnded);
        audio.play().catch(() => {
          audio.removeEventListener("ended", handleEnded);
          resolve();
        });
      });
    },
    [getNextSfxFromPool]
  );

  const toggleMute = useCallback(() => {
    const newMuted = !isMutedRef.current;
    isMutedRef.current = newMuted;
    setIsMuted(newMuted);

    const currentTrack = currentTrackRef.current;
    if (currentTrack) {
      const audio = musicRefs.current.get(currentTrack);
      if (audio) {
        audio.volume = newMuted ? 0 : settings.musicVolume;
      }
    }
  }, [settings.musicVolume]);

  useEffect(() => {
    const music = musicRefs.current;
    return () => {
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
      music.forEach((audio) => {
        audio.pause();
      });
    };
  }, []);

  return { playMusic, fadeOutMusic, stopMusic, playSfx, preload, isMuted, toggleMute };
}
