import { JUDGMENT_LABELS } from "../gameData";
import type {
  CardSelection,
  InfoCard,
  Judgment,
  TeacherCharacter,
  TrainingQuestion,
} from "../types";
import GameHud from "./GameHud";

interface StageScreenProps {
  character: TeacherCharacter;
  question: TrainingQuestion;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  totalPossibleScore: number;
  xp: number;
  lives: number;
  selections: Record<string, CardSelection>;
  onJudge: (card: InfoCard, selected: Judgment) => void;
  onNextQuestion: () => void;
}

const JUDGMENT_ORDER: Judgment[] = ["safe", "caution", "danger"];

function getResultTone(selection?: CardSelection): string {
  if (!selection) {
    return "border-cyan-200/25 bg-slate-950/80";
  }

  if (selection.outcome.type === "correct") {
    return "border-emerald-300/70 bg-emerald-300/10 shadow-glow animate-sparkle";
  }

  if (selection.outcome.type === "partial") {
    return "border-amber-200/70 bg-amber-200/10 shadow-amber";
  }

  return "border-rose-400/80 bg-rose-500/10 animate-warn";
}

export default function StageScreen({
  character,
  question,
  questionIndex,
  totalQuestions,
  score,
  totalPossibleScore,
  xp,
  lives,
  selections,
  onJudge,
  onNextQuestion,
}: StageScreenProps) {
  const card = question.card;
  const selection = selections[card.id];
  const progressPercent = Math.round(((questionIndex + 1) / totalQuestions) * 100);

  return (
    <main className="min-h-screen bg-dungeon px-4 py-5 text-white sm:px-6 lg:px-8">
      <section className="mx-auto grid w-full max-w-[1500px] gap-5">
        <GameHud
          character={character}
          questionIndex={questionIndex}
          totalQuestions={totalQuestions}
          score={score}
          totalPossibleScore={totalPossibleScore}
          xp={xp}
          lives={lives}
        />

        <section className="rpg-panel overflow-hidden">
          <div className="grid gap-6 p-5 xl:grid-cols-[0.78fr_1.22fr] xl:p-7">
            <aside className="grid gap-5">
              <div>
                <p className="section-kicker">
                  문제 {questionIndex + 1} / {totalQuestions}
                </p>
                <h1 className="mt-2 text-4xl font-black leading-tight text-white">
                  {question.stageSubtitle}
                </h1>
                <p className="mt-3 text-xl font-bold leading-relaxed text-amber-100">
                  {question.situation}
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/10 p-5">
                <div className="mb-2 flex justify-between text-sm font-black text-slate-300">
                  <span>전체 진행률</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full border border-white/15 bg-slate-950">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-cyan-300 to-amber-200 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-4">
                <div className="dialogue-row">
                  <img
                    className="dialogue-portrait"
                    src="/assets/guide-mentor.png"
                    alt="안내자 루미"
                  />
                  <div className="dialogue-bubble">
                    <p className="dialogue-name">루미</p>
                    <p>
                      {selection
                        ? `${selection.outcome.title}! 정답은 '${JUDGMENT_LABELS[card.answer].label}'이에요.`
                        : "이 정보 조각을 AI 입력창에 넣어도 될지 함께 판단해볼까요?"}
                    </p>
                  </div>
                </div>

                <div className="dialogue-row dialogue-row-player">
                  <img
                    className="dialogue-portrait"
                    src={character.imagePath}
                    alt={character.name}
                  />
                  <div className="dialogue-bubble dialogue-bubble-player">
                    <p className="dialogue-name">{character.name}</p>
                    <p>
                      {selection
                        ? `저는 '${JUDGMENT_LABELS[selection.selected].label}'으로 판단했어요.`
                        : "상황과 개인정보 단서를 확인한 뒤 선택해볼게요."}
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            <div className="grid gap-5">
              <article className={`rounded-2xl border p-5 shadow-2xl ${getResultTone(selection)}`}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-xl border border-cyan-100/20 bg-cyan-300/10 px-4 py-2 text-base font-black text-cyan-100">
                    {question.location}
                  </span>
                  <span className="rounded-xl border border-white/10 bg-black/30 px-4 py-2 text-base font-black text-slate-200">
                    {question.lesson}
                  </span>
                </div>
                <p className="text-3xl font-black leading-relaxed text-white sm:text-4xl">
                  {card.text}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {JUDGMENT_ORDER.map((judgment) => (
                    <button
                      key={judgment}
                      className={`judgment-button bg-gradient-to-r ${JUDGMENT_LABELS[judgment].tone}`}
                      type="button"
                      disabled={Boolean(selection)}
                      onClick={() => onJudge(card, judgment)}
                    >
                      <span>{JUDGMENT_LABELS[judgment].label}</span>
                      <small>{JUDGMENT_LABELS[judgment].short}</small>
                    </button>
                  ))}
                </div>
              </article>

              {selection ? (
                <section className="rpg-panel p-5 animate-fadeUp">
                  <p className="section-kicker">루미의 피드백</p>
                  <h2 className="mt-1 text-3xl font-black text-white">
                    {selection.outcome.message}
                  </h2>
                  <p className="mt-3 rounded-xl border border-white/15 bg-black/25 p-4 text-xl font-bold text-amber-100">
                    {card.shortReason}
                  </p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="explain-box">
                      <h3>왜 조심해야 하나요?</h3>
                      <p>{card.whyRisky}</p>
                    </div>
                    <div className="explain-box">
                      <h3>어떻게 바꾸면 안전할까요?</h3>
                      <p>{card.saferAction}</p>
                    </div>
                  </div>
                </section>
              ) : (
                <section className="rpg-panel p-5">
                  <p className="section-kicker">판단 기준</p>
                  <p className="mt-2 text-xl leading-relaxed text-slate-200">
                    이름이 없어도 학교명, 학년, 반, 번호, 상담, 건강, 성적, 앱 권한이 결합되면
                    학생을 알아볼 수 있습니다.
                  </p>
                </section>
              )}

              <div className="flex justify-end">
                <button
                  className="rpg-button text-xl"
                  type="button"
                  disabled={!selection}
                  onClick={onNextQuestion}
                >
                  {questionIndex === totalQuestions - 1 ? "결과 확인" : "다음 대화로"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
