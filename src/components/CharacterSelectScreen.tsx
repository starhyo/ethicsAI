import type { CharacterStats, TeacherCharacter } from "../types";

interface CharacterSelectScreenProps {
  characters: TeacherCharacter[];
  selectedCharacterId: string;
  onChoose: (character: TeacherCharacter) => void;
  onContinue: () => void;
}

const STAT_LABELS: Array<[keyof CharacterStats, string]> = [
  ["privacy", "개인정보 감수성"],
  ["fairness", "공정성 감각"],
  ["responsibility", "책임성"],
  ["transparency", "투명성"],
];

export default function CharacterSelectScreen({
  characters,
  selectedCharacterId,
  onChoose,
  onContinue,
}: CharacterSelectScreenProps) {
  return (
    <main className="min-h-screen bg-dungeon px-4 py-8 text-white sm:px-8">
      <section className="mx-auto grid w-full max-w-7xl gap-8">
        <div className="text-center">
          <p className="section-kicker">캐릭터 선택</p>
          <h1 className="section-title">디지털 윤리 수호 교사를 선택하세요</h1>
          <p className="mx-auto mt-3 max-w-3xl text-xl text-slate-300">
            능력치는 분위기를 위한 RPG 요소입니다. 중요한 것은 선택 후 마주할 판단의 기준입니다.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {characters.map((character) => {
            const isSelected = character.id === selectedCharacterId;

            return (
              <button
                key={character.id}
                className={`character-card ${isSelected ? "character-card-selected" : ""}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChoose(character)}
              >
                <div className={`mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br ${character.aura} p-1 shadow-glow`}>
                  <div className="grid h-full w-full place-items-center rounded-full bg-slate-950 text-center">
                    <span className="text-3xl font-black text-white">{character.name.slice(0, 2)}</span>
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-lg font-black text-cyan-200">{character.title}</p>
                  <h2 className="mt-1 text-2xl font-black">{character.name}</h2>
                  <p className="mt-3 min-h-20 text-lg leading-relaxed text-slate-300">
                    {character.description}
                  </p>
                </div>
                <div className="mt-5 grid gap-3">
                  {STAT_LABELS.map(([key, label]) => (
                    <div key={key}>
                      <div className="mb-1 flex justify-between text-sm font-bold text-slate-200">
                        <span>{label}</span>
                        <span>{character.stats[key]}</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                        <span
                          className={`block h-full rounded-full bg-gradient-to-r ${character.aura}`}
                          style={{ width: `${character.stats[key]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-center">
          <button className="rpg-button text-xl" type="button" onClick={onContinue}>
            선택 완료
          </button>
        </div>
      </section>
    </main>
  );
}
