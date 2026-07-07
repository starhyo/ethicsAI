import { useMemo, useState } from "react";
import { DISCUSSION_QUESTIONS, TEACHER_CHARACTERS, TRAINING_QUESTIONS } from "./gameData";
import CharacterSelectScreen from "./components/CharacterSelectScreen";
import DiscussionScreen from "./components/DiscussionScreen";
import ResultScreen from "./components/ResultScreen";
import StageScreen from "./components/StageScreen";
import StartScreen from "./components/StartScreen";
import StoryIntroScreen from "./components/StoryIntroScreen";
import type {
  CardSelection,
  GameScreen,
  InfoCard,
  Judgment,
  TeacherCharacter,
} from "./types";
import {
  SCORE_FOR_CORRECT,
  STARTING_LIVES,
  evaluateSelection,
  getPracticeSentence,
  getScorePercent,
} from "./utils/score";
import { playSoundEffect } from "./utils/sound";

const HIGH_SCORE_KEY = "ai-ethics-dungeon-high-score";

function getStoredHighScore(): number {
  const stored = window.localStorage.getItem(HIGH_SCORE_KEY);
  const parsed = Number(stored);

  return Number.isFinite(parsed) ? parsed : 0;
}

export default function App() {
  const totalPossibleScore = useMemo(
    () => TRAINING_QUESTIONS.length * SCORE_FOR_CORRECT,
    [],
  );
  const [screen, setScreen] = useState<GameScreen>("start");
  const [selectedCharacterId, setSelectedCharacterId] = useState(TEACHER_CHARACTERS[0].id);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [lives, setLives] = useState(STARTING_LIVES);
  const [selections, setSelections] = useState<Record<string, CardSelection>>({});
  const [highScore, setHighScore] = useState(getStoredHighScore);
  const [copied, setCopied] = useState(false);

  const selectedCharacter =
    TEACHER_CHARACTERS.find((character) => character.id === selectedCharacterId) ??
    TEACHER_CHARACTERS[0];

  const currentQuestion = TRAINING_QUESTIONS[questionIndex];
  const scorePercent = getScorePercent(score, totalPossibleScore);

  const resetGame = () => {
    setScreen("start");
    setSelectedCharacterId(TEACHER_CHARACTERS[0].id);
    setQuestionIndex(0);
    setScore(0);
    setXp(0);
    setLives(STARTING_LIVES);
    setSelections({});
    setCopied(false);
  };

  const goToCharacterSelect = () => {
    playSoundEffect("select");
    setScreen("character");
  };

  const chooseCharacter = (character: TeacherCharacter) => {
    playSoundEffect("select");
    setSelectedCharacterId(character.id);
  };

  const goToIntro = () => {
    playSoundEffect("select");
    setScreen("intro");
  };

  const enterDungeon = () => {
    playSoundEffect("stage-clear");
    setScreen("stage");
  };

  const handleCardJudgment = (card: InfoCard, selected: Judgment) => {
    if (selections[card.id]) {
      return;
    }

    const outcome = evaluateSelection(card, selected);

    setScore((current) => current + outcome.scoreDelta);
    setXp((current) => current + outcome.xpDelta);
    setLives((current) => Math.max(0, current + outcome.lifeDelta));
    setSelections((current) => ({
      ...current,
      [card.id]: {
        cardId: card.id,
        selected,
        outcome,
      },
    }));
    playSoundEffect(outcome.type === "wrong" ? "wrong" : outcome.type);
  };

  const finishGame = () => {
    const nextHighScore = Math.max(highScore, scorePercent);
    window.localStorage.setItem(HIGH_SCORE_KEY, String(nextHighScore));
    setHighScore(nextHighScore);
    setScreen("result");
    playSoundEffect("stage-clear");
  };

  const goToNextQuestion = () => {
    if (questionIndex >= TRAINING_QUESTIONS.length - 1) {
      finishGame();
      return;
    }

    setQuestionIndex((current) => current + 1);
    playSoundEffect("select");
  };

  const copyResult = async () => {
    const text = [
      "AI 윤리 던전 결과",
      `캐릭터: ${selectedCharacter.name}`,
      `최종 점수: ${scorePercent}점`,
      `획득 점수: ${score}/${totalPossibleScore}`,
      `실천 문장: ${getPracticeSentence(scorePercent)}`,
    ].join("\n");

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  if (screen === "start") {
    return <StartScreen onStart={goToCharacterSelect} />;
  }

  if (screen === "character") {
    return (
      <CharacterSelectScreen
        characters={TEACHER_CHARACTERS}
        selectedCharacterId={selectedCharacterId}
        onChoose={chooseCharacter}
        onContinue={goToIntro}
      />
    );
  }

  if (screen === "intro") {
    return <StoryIntroScreen character={selectedCharacter} onEnter={enterDungeon} />;
  }

  if (screen === "result") {
    return (
      <ResultScreen
        score={score}
        scorePercent={scorePercent}
        totalPossibleScore={totalPossibleScore}
        highScore={highScore}
        character={selectedCharacter}
        selections={Object.values(selections)}
        onRestart={resetGame}
        onCopy={copyResult}
        copied={copied}
        onDiscussion={() => setScreen("discussion")}
      />
    );
  }

  if (screen === "discussion") {
    return (
      <DiscussionScreen
        questions={DISCUSSION_QUESTIONS}
        onBack={() => setScreen("result")}
        onRestart={resetGame}
      />
    );
  }

  return (
    <StageScreen
      character={selectedCharacter}
      question={currentQuestion}
      questionIndex={questionIndex}
      totalQuestions={TRAINING_QUESTIONS.length}
      score={score}
      totalPossibleScore={totalPossibleScore}
      xp={xp}
      lives={lives}
      selections={selections}
      onJudge={handleCardJudgment}
      onNextQuestion={goToNextQuestion}
    />
  );
}
