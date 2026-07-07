import { JUDGMENT_LABELS } from "../gameData";
import type { InfoCard, Judgment, SelectionOutcome } from "../types";

interface FeedbackModalProps {
  card: InfoCard;
  selected: Judgment;
  outcome: SelectionOutcome;
  onClose: () => void;
}

export default function FeedbackModal({ card, selected, outcome, onClose }: FeedbackModalProps) {
  const isWrong = outcome.type === "wrong";
  const isPartial = outcome.type === "partial";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <section
        className={`w-full max-w-3xl rounded-2xl border p-5 shadow-2xl sm:p-7 ${
          isWrong
            ? "border-rose-300/60 bg-rose-950"
            : isPartial
              ? "border-amber-200/60 bg-amber-950"
              : "border-emerald-200/60 bg-emerald-950"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <img
            className="h-28 w-28 rounded-xl border border-white/20 object-cover"
            src="/assets/guide-mentor.png"
            alt=""
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="text-base font-black text-cyan-100">
              내 선택: {JUDGMENT_LABELS[selected].label} · 정답: {JUDGMENT_LABELS[card.answer].label}
            </p>
            <h2 id="feedback-title" className="mt-1 text-3xl font-black text-white">
              {outcome.title}
            </h2>
            <p className="mt-2 text-xl font-bold text-white">{outcome.message}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="explain-box">
            <h3>왜 위험한가</h3>
            <p>{card.whyRisky}</p>
          </div>
          <div className="explain-box">
            <h3>어떻게 바꾸면 안전한가</h3>
            <p>{card.saferAction}</p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-white/15 bg-black/25 p-4 text-lg text-slate-100">
          {card.shortReason}
        </div>

        <div className="mt-6 flex justify-end">
          <button className="rpg-button text-lg" type="button" onClick={onClose} autoFocus>
            확인
          </button>
        </div>
      </section>
    </div>
  );
}
