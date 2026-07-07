import type { StageData, TeacherCharacter } from "../types";

interface DialoguePanelProps {
  character: TeacherCharacter;
  stage: StageData;
}

export default function DialoguePanel({ character, stage }: DialoguePanelProps) {
  return (
    <aside className="rpg-panel overflow-hidden">
      <div className="grid gap-4 p-5 sm:grid-cols-[160px_1fr]">
        <img
          className="h-40 w-40 rounded-xl border border-amber-200/30 object-cover shadow-amber"
          src="/assets/guide-mentor.png"
          alt="AI 윤리 던전 안내자 루미"
        />
        <div>
          <p className="section-kicker">안내자 루미</p>
          <h2 className="text-2xl font-black text-white">{stage.location}</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-200">{stage.guideLine}</p>
          <p className="mt-4 rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-4 text-base font-bold text-cyan-50">
            {character.name}님, 이 방의 정보 조각을 하나씩 판별해 주세요.
          </p>
        </div>
      </div>
    </aside>
  );
}
