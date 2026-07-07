import { JUDGMENT_LABELS } from "../gameData";
import type { CardSelection, InfoCard, Judgment } from "../types";

interface InfoCardGridProps {
  cards: InfoCard[];
  selections: Record<string, CardSelection>;
  onJudge: (card: InfoCard, selected: Judgment) => void;
}

const CATEGORY_LABELS: Record<InfoCard["category"], string> = {
  direct: "직접 식별",
  combined: "결합 식별",
  sensitive: "민감 정보",
  security: "데이터 보안",
  fairness: "공정성",
  transparency: "투명성",
  responsibility: "책임성",
};

function getCardTone(selection?: CardSelection): string {
  if (!selection) {
    return "border-cyan-200/20 bg-slate-950/70 hover:border-cyan-200/70 hover:shadow-glow";
  }

  if (selection.outcome.type === "correct") {
    return "border-emerald-300/70 bg-emerald-300/10 shadow-glow";
  }

  if (selection.outcome.type === "partial") {
    return "border-amber-200/70 bg-amber-200/10 shadow-amber";
  }

  return "border-rose-400/80 bg-rose-500/10 animate-warn";
}

export default function InfoCardGrid({ cards, selections, onJudge }: InfoCardGridProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const selection = selections[card.id];
        const isLocked = Boolean(selection);

        return (
          <article key={card.id} className={`data-card ${getCardTone(selection)}`}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="rounded-lg border border-white/10 bg-white/10 px-3 py-1 text-sm font-black text-cyan-100">
                조각 {index + 1}
              </span>
              <span className="rounded-lg bg-slate-950/70 px-3 py-1 text-sm font-black text-slate-200">
                {CATEGORY_LABELS[card.category]}
              </span>
            </div>
            <p className="min-h-32 text-xl font-extrabold leading-relaxed text-white">{card.text}</p>
            {selection ? (
              <div className="mt-5 rounded-xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm font-black text-slate-300">내 판단</p>
                <p className="mt-1 text-xl font-black text-white">
                  {JUDGMENT_LABELS[selection.selected].label} · {selection.outcome.title}
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-2">
                {(Object.keys(JUDGMENT_LABELS) as Judgment[]).map((judgment) => (
                  <button
                    key={judgment}
                    className={`judgment-button bg-gradient-to-r ${JUDGMENT_LABELS[judgment].tone}`}
                    type="button"
                    disabled={isLocked}
                    onClick={() => onJudge(card, judgment)}
                    aria-label={`${card.text} 카드를 ${JUDGMENT_LABELS[judgment].label}으로 판단`}
                  >
                    <span>{JUDGMENT_LABELS[judgment].label}</span>
                    <small>{JUDGMENT_LABELS[judgment].short}</small>
                  </button>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
