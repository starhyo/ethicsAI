export type GameScreen =
  | "start"
  | "character"
  | "intro"
  | "stage"
  | "result"
  | "discussion";

export type Judgment = "safe" | "caution" | "danger";

export type CardCategory =
  | "direct"
  | "combined"
  | "sensitive"
  | "security"
  | "fairness"
  | "transparency"
  | "responsibility";

export interface CharacterStats {
  privacy: number;
  fairness: number;
  responsibility: number;
  transparency: number;
}

export interface TeacherCharacter {
  id: string;
  name: string;
  title: string;
  description: string;
  aura: string;
  imagePath: string;
  stats: CharacterStats;
}

export interface InfoCard {
  id: string;
  text: string;
  answer: Judgment;
  category: CardCategory;
  shortReason: string;
  whyRisky: string;
  saferAction: string;
}

export interface StageData {
  id: string;
  title: string;
  subtitle: string;
  situation: string;
  location: string;
  guideLine: string;
  lesson: string;
  cards: InfoCard[];
}

export interface TrainingQuestion {
  id: string;
  stageId: string;
  stageTitle: string;
  stageSubtitle: string;
  location: string;
  situation: string;
  guideLine: string;
  lesson: string;
  card: InfoCard;
}

export interface CardSelection {
  cardId: string;
  selected: Judgment;
  outcome: SelectionOutcome;
}

export interface SelectionOutcome {
  type: "correct" | "partial" | "wrong";
  scoreDelta: number;
  xpDelta: number;
  lifeDelta: number;
  title: string;
  message: string;
}
