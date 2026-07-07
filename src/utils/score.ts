import type { CardSelection, InfoCard, Judgment, SelectionOutcome, StageData } from "../types";

export const SCORE_FOR_CORRECT = 10;
export const SCORE_FOR_PARTIAL = 5;
export const STARTING_LIVES = 3;

export function getTotalPossibleScore(stages: StageData[]): number {
  return stages.reduce((total, stage) => total + stage.cards.length * SCORE_FOR_CORRECT, 0);
}

export function getScorePercent(score: number, totalPossibleScore: number): number {
  if (totalPossibleScore <= 0) {
    return 0;
  }

  return Math.round((score / totalPossibleScore) * 100);
}

export function isPartialMatch(selected: Judgment, answer: Judgment): boolean {
  // 주의 판단은 안전 조치 여부를 고민했다는 뜻이므로, 인접한 판단과 부분 점수를 줍니다.
  return selected === "caution" || answer === "caution";
}

export function evaluateSelection(card: InfoCard, selected: Judgment): SelectionOutcome {
  if (selected === card.answer) {
    return {
      type: "correct",
      scoreDelta: SCORE_FOR_CORRECT,
      xpDelta: SCORE_FOR_CORRECT,
      lifeDelta: 0,
      title: "정확한 판단",
      message: "학생 정보를 지키는 좋은 선택입니다.",
    };
  }

  if (isPartialMatch(selected, card.answer)) {
    return {
      type: "partial",
      scoreDelta: SCORE_FOR_PARTIAL,
      xpDelta: SCORE_FOR_PARTIAL,
      lifeDelta: 0,
      title: "부분 정답",
      message: "핵심 위험을 일부 발견했습니다. 해설을 보고 기준을 더 정교하게 다듬어 보세요.",
    };
  }

  return {
    type: "wrong",
    scoreDelta: 0,
    xpDelta: 0,
    lifeDelta: -1,
    title: "위험 신호 놓침",
    message: "학생 정보가 노출될 수 있습니다. 다음 선택에서는 식별 가능성을 먼저 확인하세요.",
  };
}

export function getGrade(scorePercent: number): string {
  if (scorePercent >= 90) {
    return "AI 윤리 마스터 교사";
  }

  if (scorePercent >= 70) {
    return "신중한 디지털 교사";
  }

  if (scorePercent >= 50) {
    return "성장 중인 AI 활용 교사";
  }

  return "다시 도전이 필요한 교사";
}

export function getStrengths(scorePercent: number, selections: CardSelection[]): string[] {
  const correctCount = selections.filter((selection) => selection.outcome.type === "correct").length;
  const partialCount = selections.filter((selection) => selection.outcome.type === "partial").length;

  if (scorePercent >= 90) {
    return ["개인정보 식별 가능성을 빠르게 파악했습니다.", "AI 활용의 책임성과 투명성 기준이 안정적입니다."];
  }

  if (scorePercent >= 70) {
    return ["위험한 개인정보 입력을 대체로 잘 걸러냈습니다.", "익명화와 교사 검토의 필요성을 이해하고 있습니다."];
  }

  if (correctCount + partialCount >= selections.length * 0.6) {
    return ["주의가 필요한 상황을 감지하는 감각이 자라고 있습니다.", "해설을 통해 판단 기준을 보완하기 좋은 상태입니다."];
  }

  return ["AI 사용 전 멈춰서 확인하려는 태도를 연습했습니다.", "다시 도전하면 개인정보 판단 기준을 더 선명하게 익힐 수 있습니다."];
}

export function getGrowthPoints(scorePercent: number): string[] {
  if (scorePercent >= 90) {
    return ["학교 차원의 AI 활용 규칙을 동료와 함께 정리해 보세요."];
  }

  if (scorePercent >= 70) {
    return ["민감 정보와 결합 식별 정보를 구분하는 연습을 더 해보세요."];
  }

  if (scorePercent >= 50) {
    return ["이름을 지워도 학년, 반, 번호, 사건이 남으면 식별될 수 있다는 점을 기억하세요."];
  }

  return ["AI 입력창에 넣기 전, 학생을 알아볼 수 있는 단서가 있는지 먼저 표시해 보세요."];
}

export function getPracticeSentence(scorePercent: number): string {
  if (scorePercent >= 90) {
    return "나는 AI를 활용할 때 학생 데이터의 목적, 범위, 공개 여부를 먼저 확인하겠습니다.";
  }

  if (scorePercent >= 70) {
    return "나는 AI 결과를 그대로 믿지 않고 학생 맥락과 교사의 전문성으로 다시 검토하겠습니다.";
  }

  if (scorePercent >= 50) {
    return "나는 학생 정보를 AI에 넣기 전 이름뿐 아니라 결합 단서까지 지우겠습니다.";
  }

  return "나는 AI를 쓰기 전 3초 멈추고, 학생을 알아볼 정보가 있는지 확인하겠습니다.";
}
