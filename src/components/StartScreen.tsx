import { GAME_SUBTITLE, GAME_TITLE } from "../gameData";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(5, 12, 25, 0.92) 0%, rgba(5, 12, 25, 0.74) 44%, rgba(5, 12, 25, 0.3) 100%), url('/assets/title-dungeon.png')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(45,212,191,0.24),transparent_28rem)]" />
      <section className="relative z-10 flex min-h-screen w-full items-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="max-w-4xl animate-fadeUp">
          <p className="mb-5 inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-5 py-2 text-lg font-black text-cyan-100 shadow-glow">
            교사 연수용 RPG 시뮬레이션
          </p>
          <h1 className="title-text text-5xl font-black leading-tight tracking-normal text-white sm:text-7xl lg:text-8xl">
            {GAME_TITLE}
          </h1>
          <p className="mt-7 max-w-2xl text-2xl font-bold leading-relaxed text-amber-100 sm:text-3xl">
            {GAME_SUBTITLE}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button className="rpg-button text-2xl" type="button" onClick={onStart}>
              게임 시작
            </button>
            <p className="rounded-lg border border-white/15 bg-black/40 px-5 py-3 text-lg font-semibold text-slate-200 backdrop-blur">
              이 게임의 모든 학생 정보는 가상 사례입니다.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
