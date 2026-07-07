interface DiscussionScreenProps {
  questions: string[];
  onBack: () => void;
  onRestart: () => void;
}

export default function DiscussionScreen({ questions, onBack, onRestart }: DiscussionScreenProps) {
  return (
    <main className="min-h-screen bg-dungeon px-4 py-8 text-white sm:px-8">
      <section className="mx-auto grid w-full max-w-6xl gap-6">
        <div className="rpg-panel p-6 sm:p-8">
          <p className="section-kicker">연수 토의 질문</p>
          <h1 className="section-title">게임 후 함께 나눌 질문</h1>
          <p className="mt-4 text-xl text-slate-300">
            결과를 점수로만 끝내지 않고, 실제 학교의 AI 활용 약속으로 이어가기 위한 질문입니다.
          </p>
        </div>

        <ol className="grid gap-4">
          {questions.map((question, index) => (
            <li key={question} className="rpg-panel flex gap-4 p-5">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-cyan-300 text-xl font-black text-slate-950">
                {index + 1}
              </span>
              <strong className="text-2xl leading-relaxed text-white">{question}</strong>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button className="secondary-button" type="button" onClick={onBack}>
            결과로 돌아가기
          </button>
          <button className="rpg-button" type="button" onClick={onRestart}>
            다시 도전
          </button>
        </div>
      </section>
    </main>
  );
}
