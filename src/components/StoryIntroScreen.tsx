import { STORY_INTRO } from "../gameData";
import type { TeacherCharacter } from "../types";

interface StoryIntroScreenProps {
  character: TeacherCharacter;
  onEnter: () => void;
}

export default function StoryIntroScreen({ character, onEnter }: StoryIntroScreenProps) {
  return (
    <main className="min-h-screen bg-dungeon px-4 py-8 text-white sm:px-8">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.86fr_1.14fr]">
        <div className="relative animate-float">
          <div className="absolute inset-6 rounded-full bg-cyan-300/20 blur-3xl" />
          <img
            className="relative mx-auto max-h-[640px] w-full rounded-xl border border-amber-200/25 object-cover shadow-amber"
            src="/assets/guide-mentor.png"
            alt="AI 윤리 던전 안내자"
          />
        </div>
        <div className="rpg-panel p-6 sm:p-8">
          <p className="section-kicker">스토리 인트로</p>
          <h1 className="section-title">안내자 루미가 말을 건넵니다</h1>
          <div className="mt-6 grid gap-4 text-xl leading-relaxed text-slate-100">
            {STORY_INTRO.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-7 rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-5 text-lg text-cyan-50">
            선택한 캐릭터: <strong>{character.name}</strong> · {character.title}
          </div>
          <button className="rpg-button mt-8 text-xl" type="button" onClick={onEnter}>
            던전 입장
          </button>
        </div>
      </section>
    </main>
  );
}
