import { useEffect, useRef, useState } from "react";
import { GAME_CONFIG } from "./config/gameConfig";
import { useInkStory } from "./hooks/useInkStory";
import { useAudio } from "./hooks/useAudio";
import GameView from "./components/GameView";
import TitleScreen from "./components/TitleScreen";
import EndingScreen from "./components/EndingScreen";
import { saveGame, loadGame, hasSavedGame, clearSave } from "./lib/gameSave";
import storyJson from "./story/episode1.json";

type GameState = "menu" | "playing";

function App() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [hasSave, setHasSave] = useState(() => hasSavedGame(GAME_CONFIG.saveKey));
  const previousBackgroundRef = useRef<string | undefined>(undefined);
  const previousMoodRef = useRef<string | undefined>(undefined);

  const { playMusic, fadeOutMusic, playSfx, preload, isMuted, toggleMute } = useAudio(GAME_CONFIG.audio);

  const {
    textHistory,
    newBatchStartIndex,
    choices,
    tags,
    variables,
    choose,
    reset,
    continue: continueStory,
    isEnded,
    hasPendingContent,
    getState,
    loadState,
  } = useInkStory(storyJson);

  useEffect(() => {
    preload();
  }, [preload]);

  useEffect(() => {
    if (gameState !== "playing") return;

    const currentMood = tags.mood;
    if (!currentMood || currentMood === previousMoodRef.current) return;

    const isFirstMood = previousMoodRef.current === undefined;
    previousMoodRef.current = currentMood;

    if (isFirstMood) {
      playMusic(currentMood);
      return;
    }

    fadeOutMusic()
      .then(() => (GAME_CONFIG.transitionSfx ? playSfx(GAME_CONFIG.transitionSfx) : undefined))
      .then(() => playMusic(currentMood))
      .catch((err) => console.error("Audio transition failed:", err));
  }, [tags.mood, gameState, playMusic, fadeOutMusic, playSfx]);

  useEffect(() => {
    if (gameState !== "playing") return;
    if (hasPendingContent) return;

    const currentBackground = tags.background;
    if (currentBackground && currentBackground !== previousBackgroundRef.current) {
      previousBackgroundRef.current = currentBackground;
      saveGame(getState(), currentBackground, textHistory, GAME_CONFIG.saveKey);
    }
  }, [tags.background, gameState, getState, hasPendingContent, textHistory]);

  function handleNewGame() {
    clearSave(GAME_CONFIG.saveKey);
    setHasSave(false);
    reset();
    setGameState("playing");
    if (GAME_CONFIG.initialMusic) {
      playMusic(GAME_CONFIG.initialMusic);
    }
  }

  function handleContinue() {
    const save = loadGame(GAME_CONFIG.saveKey);
    if (!save) return;

    loadState(save.inkState, save.background, save.textHistory);
    setGameState("playing");
  }

  function handleReturnToMenu() {
    setGameState("menu");
    setHasSave(hasSavedGame(GAME_CONFIG.saveKey));
  }

  function handleChoose(index: number) {
    if (GAME_CONFIG.choiceSfx) {
      playSfx(GAME_CONFIG.choiceSfx);
    }
    choose(index);
  }

  if (gameState === "menu") {
    return (
      <TitleScreen
        title={GAME_CONFIG.title}
        subtitle={GAME_CONFIG.subtitle}
        terminalLabel={GAME_CONFIG.terminalLabel}
        version={GAME_CONFIG.version}
        copyright={GAME_CONFIG.copyright}
        onNewGame={handleNewGame}
        onContinue={handleContinue}
        hasSave={hasSave}
      />
    );
  }

  if (tags.show === "ending") {
    clearSave(GAME_CONFIG.saveKey);

    const trackedVariables = GAME_CONFIG.trackedVariables.map((name) => ({
      name,
      value: variables.getVariable(name),
    }));

    return <EndingScreen trackedVariables={trackedVariables} onReset={handleReturnToMenu} />;
  }

  return (
    <GameView
      backgroundName={tags.background}
      textHistory={textHistory}
      newBatchStartIndex={newBatchStartIndex}
      choices={choices}
      onChoose={handleChoose}
      onContinue={continueStory}
      isEnded={isEnded}
      hasPendingContent={hasPendingContent}
      chapterLabel={tags.mood ? GAME_CONFIG.chapterLabels[tags.mood] ?? tags.mood : undefined}
      isMuted={isMuted}
      onToggleMute={toggleMute}
    />
  );
}

export default App;
