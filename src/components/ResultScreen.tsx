import type { CardSelection, TeacherCharacter } from "../types";
import {
  getGrade,
  getGrowthPoints,
  getPracticeSentence,
  getStrengths,
} from "../utils/score";

interface ResultScreenProps {
  score: number;
  scorePercent: number;
  totalPossibleScore: number;
  highScore: number;
  character: TeacherCharacter;
  selections: CardSelection[];
  copied: boolean;
  onRestart: () => void;
  onCopy: () => void;
  onDiscussion: () => void;
}

export default function ResultScreen({
  score,
  scorePercent,
  totalPossibleScore,
  highScore,
  character,
  selections,
  copied,
  onRestart,
  onCopy,
  onDiscussion,
}: ResultScreenProps) {
  const grade = getGrade(scorePercent);
  const strengths = getStrengths(scorePercent, selections);
  const growthPoints = getGrowthPoints(scorePercent);
  const practiceSentence = getPracticeSentence(scorePercent);

  return (
    <main className="min-h-screen bg-dungeon px-4 py-8 text-white sm:px-8">
      <section className="mx-auto grid w-full max-w-7xl gap-6">
        <div className="rpg-panel overflow-hidden">
          <div className="grid gap-6 p-6 lg:grid-cols-[280px_1fr] lg:p-8">
            <img
              className="h-72 w-full rounded-xl border border-amber-200/30 object-cover shadow-amber"
              src="/assets/guide-mentor.png"
              alt="AI 윤리 던전 안내자"
            />
            <div>
              <p className="section-kicker">던전 클리어</p>
              <h1 className="section-title">{grade}</h1>
              <p className="mt-4 text-2xl font-black text-amber-100">
                최종 점수 {scorePercent}점
                <span className="ml-3 text-lg text-slate-300">
                  획득 {score}/{totalPossibleScore}
                </span>
              </p>
              <p className="mt-2 text-lg font-bold text-cyan-100">최고 점수 {highScore}점</p>
              <div className="mt-6 h-5 overflow-hidden rounded-full border border-white/15 bg-slate-950">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-200"
                  style={{ width: `${scorePercent}%` }}
                />
              </div>
              <p className="mt-6 rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-5 text-xl font-bold leading-relaxed text-cyan-50">
                AI 사용을 막는 것이 목표가 아닙니다.
                <br />
                학생의 안전과 성장을 지키며 책임 있게 활용하는 것이 목표입니다.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <section className="rpg-panel p-5">
            <h2 className="text-2xl font-black text-emerald-200">강점</h2>
            <ul className="mt-4 grid gap-3 text-lg text-slate-100">
              {strengths.map((strength) => (
                <li key={strength} className="rounded-xl bg-white/10 p-4">
                  {strength}
                </li>
              ))}
            </ul>
          </section>

          <section className="rpg-panel p-5">
            <h2 className="text-2xl font-black text-amber-200">보완할 점</h2>
            <ul className="mt-4 grid gap-3 text-lg text-slate-100">
              {growthPoints.map((point) => (
                <li key={point} className="rounded-xl bg-white/10 p-4">
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section className="rpg-panel p-5">
            <h2 className="text-2xl font-black text-cyan-200">나의 AI 윤리 실천 문장</h2>
            <p className="mt-4 rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-4 text-xl font-black leading-relaxed text-white">
              {practiceSentence}
            </p>
            <p className="mt-4 text-lg text-slate-300">선택 캐릭터: {character.name}</p>
          </section>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button className="secondary-button" type="button" onClick={onRestart}>
            다시 도전
          </button>
          <button className="secondary-button" type="button" onClick={onCopy}>
            {copied ? "복사 완료" : "결과 복사하기"}
          </button>
          <button className="rpg-button" type="button" onClick={onDiscussion}>
            연수 토의 질문 보기
          </button>
        </div>
      </section>
    </main>
  );
}
