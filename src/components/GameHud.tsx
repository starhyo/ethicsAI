import { STAGES } from "../gameData";
import type { TeacherCharacter } from "../types";
import { STARTING_LIVES, getScorePercent } from "../utils/score";

interface GameHudProps {
  character: TeacherCharacter;
  stageIndex: number;
  score: number;
  totalPossibleScore: number;
  xp: number;
  lives: number;
}

export default function GameHud({
  character,
  stageIndex,
  score,
  totalPossibleScore,
  xp,
  lives,
}: GameHudProps) {
  const scorePercent = getScorePercent(score, totalPossibleScore);
  const xpPercent = getScorePercent(xp, totalPossibleScore);

  return (
    <header className="rpg-panel grid gap-4 p-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
      <div>
        <p className="text-sm font-black text-cyan-200">플레이어</p>
        <h2 className="text-2xl font-black">{character.name}</h2>
        <p className="text-base text-slate-300">{character.title}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {STAGES.map((stage, index) => (
          <div
            key={stage.id}
            className={`stage-node ${index < stageIndex ? "stage-node-clear" : ""} ${
              index === stageIndex ? "stage-node-current" : ""
            }`}
            title={stage.subtitle}
            aria-current={index === stageIndex ? "step" : undefined}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between gap-4">
          <div className="text-lg font-black">점수 {scorePercent}점</div>
          <div className="flex gap-1" aria-label={`생명 ${lives}개`}>
            {Array.from({ length: STARTING_LIVES }).map((_, index) => (
              <span
                key={index}
                className={`heart ${index < lives ? "heart-on" : "heart-off"}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-sm font-bold text-slate-300">
            <span>경험치</span>
            <span>{xpPercent}%</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full border border-cyan-100/20 bg-slate-950">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-200 transition-all duration-500"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
