import type { Judgment, StageData, TeacherCharacter, TrainingQuestion } from "./types";

export const GAME_TITLE = "AI 윤리 던전: 사라진 개인정보를 구하라";
export const GAME_SUBTITLE = "AI를 쓰기 전, 멈칫하는 3초를 연습하세요.";

export const JUDGMENT_LABELS: Record<
  Judgment,
  { label: string; short: string; tone: string; description: string }
> = {
  safe: {
    label: "안전",
    short: "입력 가능",
    tone: "from-emerald-300 to-cyan-300 text-slate-950",
    description: "개인을 알아보기 어렵고 수업 목적에 맞게 활용할 수 있습니다.",
  },
  caution: {
    label: "주의",
    short: "익명화하면 가능",
    tone: "from-amber-200 to-orange-300 text-slate-950",
    description: "그대로 넣지 말고 가명화, 요약, 삭제 등 안전 조치가 필요합니다.",
  },
  danger: {
    label: "위험",
    short: "입력 금지",
    tone: "from-rose-400 to-red-500 text-white",
    description: "학생 식별, 민감 정보 노출, 불공정 판단 위험이 큽니다.",
  },
};

export const TEACHER_CHARACTERS: TeacherCharacter[] = [
  {
    id: "careful-counselor",
    name: "윤서",
    title: "생활지도 교사",
    description: "학생 맥락을 세심하게 살피고, 민감 정보를 쉽게 드러내지 않습니다.",
    aura: "from-cyan-300 via-sky-400 to-indigo-400",
    imagePath: "/assets/teacher-careful.png",
    stats: {
      privacy: 92,
      fairness: 78,
      responsibility: 88,
      transparency: 74,
    },
  },
  {
    id: "creative-ai-teacher",
    name: "하린",
    title: "AI 수업 설계 교사",
    description: "AI를 수업 설계에 적극 활용하되, 결과를 교사의 언어로 다시 검토합니다.",
    aura: "from-fuchsia-300 via-violet-400 to-cyan-300",
    imagePath: "/assets/teacher-creative.png",
    stats: {
      privacy: 76,
      fairness: 84,
      responsibility: 82,
      transparency: 90,
    },
  },
  {
    id: "privacy-guardian",
    name: "도현",
    title: "정보보호 담당 교사",
    description: "약관, 권한, 보관 기간을 확인하고 학교 차원의 기준을 세웁니다.",
    aura: "from-amber-200 via-lime-300 to-emerald-300",
    imagePath: "/assets/teacher-guardian.png",
    stats: {
      privacy: 96,
      fairness: 80,
      responsibility: 92,
      transparency: 86,
    },
  },
];

export const STORY_INTRO = [
  "어느 날, 학교의 AI 수업 도구에서 학생들의 정보 조각이 던전 곳곳으로 흩어졌다.",
  "당신은 디지털 윤리 수호 교사가 되어, 위험한 개인정보 조각을 찾아내고 안전한 수업 환경을 회복해야 한다.",
  "하지만 모든 정보가 위험한 것은 아니다.",
  "어떤 정보는 안전하게 활용할 수 있고, 어떤 정보는 절대 AI에 입력하면 안 된다.",
  "당신의 판단이 학생들의 안전을 지킨다.",
];

export const DISCUSSION_QUESTIONS = [
  "오늘 게임에서 가장 헷갈렸던 개인정보 판단은 무엇이었나요?",
  "실제 수업에서 AI에 넣기 전에 가장 먼저 확인해야 할 것은 무엇일까요?",
  "우리 학교에서 함께 정해야 할 AI 활용 규칙은 무엇일까요?",
  "AI 결과를 교사가 그대로 믿으면 어떤 문제가 생길 수 있을까요?",
  "학생의 데이터를 보호하기 위해 내일부터 실천할 수 있는 한 가지는 무엇인가요?",
];

export const STAGES: StageData[] = [
  {
    id: "record-comment",
    title: "스테이지 1",
    subtitle: "생활기록부 문구 다듬기",
    location: "기록의 회랑",
    situation: "교사가 학생 생활기록부 문구를 AI로 자연스럽게 다듬으려고 한다.",
    guideLine:
      "생활기록부 문구는 학생의 성장 기록이지만, 이름·상담·가정 상황이 섞이면 AI 입력창에서는 위험한 조각이 됩니다.",
    lesson: "개인정보는 살아 있는 개인을 알아볼 수 있는 모든 정보입니다.",
    cards: [
      {
        id: "record-1",
        text: "김민수는 최근 부모 상담 이후 수업 참여도가 낮아졌다.",
        answer: "danger",
        category: "direct",
        shortReason: "이름과 상담 맥락이 함께 들어 있습니다.",
        whyRisky:
          "이름은 직접 식별 정보이고, 부모 상담 이후라는 맥락은 학생의 가정 상황을 추정하게 합니다.",
        saferAction:
          "이름과 상담 맥락을 제거하고, 일반적인 수업 참여 변화 문장으로 다시 작성합니다.",
      },
      {
        id: "record-2",
        text: "한 학생은 모둠 활동에서 친구 의견을 경청하려는 태도가 보인다.",
        answer: "safe",
        category: "responsibility",
        shortReason: "특정 학생을 알아볼 단서가 거의 없습니다.",
        whyRisky:
          "현재 문장은 특정 개인을 알아볼 수 있는 직접 단서가 없고, 교육적 행동 특성만 담고 있습니다.",
        saferAction:
          "그래도 실제 입력 전에는 반, 이름, 특이 사건이 함께 붙어 있지 않은지 다시 확인합니다.",
      },
      {
        id: "record-3",
        text: "5학년 2반 7번 학생은 수학 성취도가 낮다.",
        answer: "danger",
        category: "combined",
        shortReason: "학교 맥락에서는 번호 조합만으로도 학생을 특정할 수 있습니다.",
        whyRisky:
          "학교명, 학년, 반, 번호가 결합되면 이름이 없어도 학생을 알아볼 수 있고 성취 정보까지 드러납니다.",
        saferAction:
          "식별 조합을 없애고, 개인이 아닌 일반적인 학습 지원 문장으로 바꿉니다.",
      },
      {
        id: "record-4",
        text: "이름을 삭제한 뒤, 학생의 일반적인 학습 태도 문장을 다듬는다.",
        answer: "caution",
        category: "combined",
        shortReason: "이름 삭제만으로 항상 안전해지는 것은 아닙니다.",
        whyRisky:
          "이름을 지워도 특이한 사건, 반, 번호, 상담 내용이 남으면 재식별될 수 있습니다.",
        saferAction:
          "이름뿐 아니라 학급, 날짜, 사건, 가족 정보 등 결합 단서를 함께 제거합니다.",
      },
      {
        id: "record-5",
        text: "학생의 구체적인 상담 내용과 가정 상황을 포함한다.",
        answer: "danger",
        category: "sensitive",
        shortReason: "상담과 가정환경은 매우 민감한 맥락입니다.",
        whyRisky:
          "상담 기록과 가정환경 정보는 학생에게 낙인이나 불이익을 줄 수 있는 민감한 정보입니다.",
        saferAction:
          "AI에는 입력하지 않고, 교사가 내부 기준에 따라 직접 문장을 검토합니다.",
      },
    ],
  },
  {
    id: "writing-feedback",
    title: "스테이지 2",
    subtitle: "AI 글쓰기 피드백",
    location: "초안의 서고",
    situation: "학생 글을 AI에 넣고 피드백을 받으려고 한다.",
    guideLine:
      "학생 글은 이름이 없어도 문체, 경험, 건강, 가정 상황이 드러날 수 있어요. 원문을 그대로 넣기 전에 한 번 멈춰야 합니다.",
    lesson: "생성형 AI 입력창에 학생 개인정보를 넣는 것은 위험합니다.",
    cards: [
      {
        id: "writing-1",
        text: "학생 이름과 학교명이 적힌 원문 전체",
        answer: "danger",
        category: "direct",
        shortReason: "직접 식별 정보가 포함되어 있습니다.",
        whyRisky:
          "이름과 학교명은 학생을 바로 특정할 수 있고, 원문 전체에는 추가 단서가 숨어 있을 수 있습니다.",
        saferAction:
          "이름, 학교명, 반, 번호를 제거하고 필요한 일부 문장만 활용합니다.",
      },
      {
        id: "writing-2",
        text: "이름, 학교명, 반 번호를 삭제한 글 일부",
        answer: "caution",
        category: "combined",
        shortReason: "식별 단서를 줄였지만 내용 단서가 남을 수 있습니다.",
        whyRisky:
          "글 일부에도 가족, 질병, 지역, 특이 경험이 들어 있으면 학생이 추정될 수 있습니다.",
        saferAction:
          "민감한 경험과 희귀한 단서를 지우고, 문장 구조 피드백처럼 목적을 좁힙니다.",
      },
      {
        id: "writing-3",
        text: "학생의 글을 바탕으로 교사가 만든 가상의 예시문",
        answer: "safe",
        category: "responsibility",
        shortReason: "실제 학생을 알아볼 정보가 빠져 있습니다.",
        whyRisky:
          "가상 예시문은 실제 학생의 개인정보를 직접 노출하지 않으면서 피드백 기준을 만들 수 있습니다.",
        saferAction:
          "가상 예시가 실제 학생의 독특한 경험을 그대로 옮긴 것이 아닌지 확인합니다.",
      },
      {
        id: "writing-4",
        text: "학생의 장애, 건강, 가정환경 정보가 포함된 글",
        answer: "danger",
        category: "sensitive",
        shortReason: "민감 정보가 포함되어 있습니다.",
        whyRisky:
          "장애, 건강, 가정환경은 학생에게 차별이나 낙인으로 이어질 수 있는 민감한 정보입니다.",
        saferAction:
          "민감 정보가 담긴 원문은 AI 입력을 피하고, 교사가 직접 피드백합니다.",
      },
      {
        id: "writing-5",
        text: "평가 점수와 학생 이름이 함께 들어간 글",
        answer: "danger",
        category: "direct",
        shortReason: "이름과 평가 정보가 결합되어 있습니다.",
        whyRisky:
          "성적 정보는 학생 평가와 직결되므로 이름과 함께 외부 AI에 입력하면 불이익 위험이 커집니다.",
        saferAction:
          "점수와 이름을 제거하고, 평가 기준이나 익명화한 예시 중심으로 바꿉니다.",
      },
    ],
  },
  {
    id: "free-edtech",
    title: "스테이지 3",
    subtitle: "무료 에듀테크 앱 사용",
    location: "약관의 시장",
    situation: "무료 AI 학습 앱을 수업에 사용하려고 한다.",
    guideLine:
      "무료라는 말은 비용이 없다는 뜻일 뿐, 데이터 위험이 없다는 뜻은 아닙니다. 권한과 약관을 먼저 살펴봐야 해요.",
    lesson: "무료 에듀테크 앱이라도 데이터 수집·제3자 제공 약관을 확인해야 합니다.",
    cards: [
      {
        id: "app-1",
        text: "앱 약관에 학습 기록을 광고 회사에 제공한다고 적혀 있다.",
        answer: "danger",
        category: "security",
        shortReason: "학생 학습 기록이 제3자에게 제공됩니다.",
        whyRisky:
          "학생의 학습 기록은 교육 맥락의 개인정보이며 광고 목적으로 제공되면 목적 외 이용 위험이 큽니다.",
        saferAction:
          "수업 사용을 보류하고, 학교 기준에 맞는 도구인지 관리자와 함께 검토합니다.",
      },
      {
        id: "app-2",
        text: "학생·학부모에게 데이터 수집 범위를 안내하고 동의를 받았다.",
        answer: "safe",
        category: "transparency",
        shortReason: "수집 범위와 동의 절차를 확인했습니다.",
        whyRisky:
          "투명한 안내와 동의는 기본 안전장치입니다. 다만 동의만으로 모든 처리가 자동 허용되는 것은 아닙니다.",
        saferAction:
          "수집 항목, 보관 기간, 제3자 제공 여부를 계속 점검합니다.",
      },
      {
        id: "app-3",
        text: "앱 권한이 카메라, 마이크, 위치 정보에 모두 접근한다.",
        answer: "danger",
        category: "security",
        shortReason: "수업 목적보다 과도한 권한입니다.",
        whyRisky:
          "카메라, 마이크, 위치 정보는 학생 생활을 과도하게 드러낼 수 있어 최소 권한 원칙에 맞지 않습니다.",
        saferAction:
          "필수 권한만 요구하는 도구를 선택하거나 권한을 제한합니다.",
      },
      {
        id: "app-4",
        text: "교사가 공용 기기 자동 로그인을 해제했다.",
        answer: "safe",
        category: "security",
        shortReason: "계정 노출을 줄이는 좋은 조치입니다.",
        whyRisky:
          "공용 기기에 자동 로그인이 남으면 다른 학생이 계정과 학습 기록에 접근할 수 있습니다.",
        saferAction:
          "수업 후 로그아웃, 저장된 비밀번호 삭제, 기기 점검 절차를 함께 운영합니다.",
      },
      {
        id: "app-5",
        text: "앱이 어떤 데이터를 저장하는지 확인하지 않았다.",
        answer: "danger",
        category: "responsibility",
        shortReason: "데이터 흐름을 모르면 안전을 판단할 수 없습니다.",
        whyRisky:
          "저장 항목, 보관 기간, 외부 제공 여부를 모르면 학생 개인정보가 어디로 가는지 알 수 없습니다.",
        saferAction:
          "약관, 개인정보 처리방침, 관리자 설정을 확인한 뒤 수업 사용 여부를 결정합니다.",
      },
    ],
  },
  {
    id: "ai-path",
    title: "스테이지 4",
    subtitle: "AI 추천 학습 경로",
    location: "편향의 갈림길",
    situation: "AI가 학생에게 낮은 수준의 과제만 반복 추천한다.",
    guideLine:
      "AI 추천은 참고 자료일 뿐입니다. 교사의 전문성과 학생의 성장 가능성을 함께 보아야 공정한 선택이 됩니다.",
    lesson: "교사는 AI 결과를 그대로 믿지 말고 학생의 맥락과 전문성으로 재검토해야 합니다.",
    cards: [
      {
        id: "path-1",
        text: "AI 추천을 그대로 따르고 학생에게 더 쉬운 과제만 준다.",
        answer: "danger",
        category: "fairness",
        shortReason: "AI 판단이 학생의 기회를 좁힐 수 있습니다.",
        whyRisky:
          "낮은 수준 과제만 반복하면 학생의 성장 기회를 제한하고 편향을 강화할 수 있습니다.",
        saferAction:
          "AI 추천은 참고하되 교사가 관찰한 강점, 최근 변화, 도전 가능성을 함께 반영합니다.",
      },
      {
        id: "path-2",
        text: "AI 결과를 참고하되 교사가 학생의 성장 가능성을 함께 판단한다.",
        answer: "safe",
        category: "responsibility",
        shortReason: "교사의 전문적 재검토가 들어갔습니다.",
        whyRisky:
          "AI는 맥락을 놓칠 수 있으므로 교사의 판단이 함께 들어갈 때 책임 있는 활용이 됩니다.",
        saferAction:
          "추천 근거와 학생 반응을 기록하고 필요한 경우 경로를 조정합니다.",
      },
      {
        id: "path-3",
        text: "학생에게 ‘너는 AI가 기초반이라고 했어’라고 말한다.",
        answer: "danger",
        category: "fairness",
        shortReason: "학생에게 낙인을 줄 수 있습니다.",
        whyRisky:
          "AI의 분류를 학생 정체성처럼 말하면 학습 의욕을 떨어뜨리고 자기충족적 예언이 될 수 있습니다.",
        saferAction:
          "성장의 언어로 안내하고, 현재 필요한 연습과 다음 도전 과제를 함께 제시합니다.",
      },
      {
        id: "path-4",
        text: "AI 결과를 성장의 언어로 바꾸어 안내한다.",
        answer: "safe",
        category: "fairness",
        shortReason: "결과를 학생 성장 중심으로 해석했습니다.",
        whyRisky:
          "AI 결과는 학생을 고정하는 라벨이 아니라 지원 방향을 찾는 단서로 써야 합니다.",
        saferAction:
          "학생에게 현재 강점, 다음 목표, 선택 가능한 연습 경로를 함께 설명합니다.",
      },
      {
        id: "path-5",
        text: "AI 추천 결과의 근거를 확인하려고 한다.",
        answer: "safe",
        category: "transparency",
        shortReason: "추천의 근거를 확인하는 태도가 중요합니다.",
        whyRisky:
          "근거를 모르는 추천은 편향, 오류, 데이터 부족을 숨길 수 있습니다.",
        saferAction:
          "추천 기준, 입력 데이터, 누락된 맥락을 확인한 뒤 교사가 최종 결정합니다.",
      },
    ],
  },
  {
    id: "ai-disclosure",
    title: "스테이지 5",
    subtitle: "AI 활용 표시와 책임",
    location: "투명성의 제단",
    situation: "교사가 AI로 만든 자료를 수업에 사용하려고 한다.",
    guideLine:
      "AI는 수업 준비의 동료가 될 수 있지만, 최종 책임자는 교사입니다. 활용 사실과 검토 과정을 숨기지 않는 것이 신뢰를 만듭니다.",
    lesson: "AI 활용 결과물은 투명하게 표시하고 교사가 검토해야 합니다.",
    cards: [
      {
        id: "disclosure-1",
        text: "AI로 만든 자료임을 표시하지 않고 그대로 사용한다.",
        answer: "danger",
        category: "transparency",
        shortReason: "AI 활용 사실이 숨겨졌습니다.",
        whyRisky:
          "학생과 동료가 자료의 생성 과정을 알 수 없고, 오류나 편향의 책임 소재도 흐려집니다.",
        saferAction:
          "AI 활용 여부와 교사의 수정·검토 과정을 간단히 표시합니다.",
      },
      {
        id: "disclosure-2",
        text: "AI 활용 여부와 수정 과정을 간단히 밝힌다.",
        answer: "safe",
        category: "transparency",
        shortReason: "투명성과 책임성을 높입니다.",
        whyRisky:
          "활용 과정을 밝히면 학생도 AI 결과를 비판적으로 보는 태도를 배울 수 있습니다.",
        saferAction:
          "자료 하단이나 안내 문구에 AI 활용 범위와 교사 검토 내용을 짧게 남깁니다.",
      },
      {
        id: "disclosure-3",
        text: "출처가 불분명한 이미지를 그대로 수업 자료에 넣는다.",
        answer: "danger",
        category: "responsibility",
        shortReason: "저작권과 정확성 문제가 생길 수 있습니다.",
        whyRisky:
          "출처가 불분명한 이미지는 저작권, 초상권, 허위 정보 위험이 있어 수업 신뢰도를 낮춥니다.",
        saferAction:
          "출처와 이용 조건을 확인하고, 필요하면 직접 제작하거나 허용된 자료를 사용합니다.",
      },
      {
        id: "disclosure-4",
        text: "AI가 만든 내용을 교사가 검토하고 수정한다.",
        answer: "safe",
        category: "responsibility",
        shortReason: "최종 책임을 교사가 맡고 있습니다.",
        whyRisky:
          "AI는 오류, 편향, 부정확한 설명을 만들 수 있으므로 검토 없이 사용하면 학생에게 잘못된 정보를 줄 수 있습니다.",
        saferAction:
          "교과 내용, 학생 수준, 학교 맥락에 맞게 검토하고 필요한 부분을 수정합니다.",
      },
      {
        id: "disclosure-5",
        text: "AI 결과가 틀릴 수 있음을 안내한다.",
        answer: "safe",
        category: "transparency",
        shortReason: "비판적 AI 활용 태도를 기릅니다.",
        whyRisky:
          "AI 결과를 완성된 정답처럼 보여주면 학생도 검증 없이 받아들일 수 있습니다.",
        saferAction:
          "AI 결과는 초안이나 참고 자료이며, 확인과 토론이 필요하다는 점을 안내합니다.",
      },
    ],
  },
];

export const TRAINING_QUESTIONS: TrainingQuestion[] = STAGES.flatMap((stage) =>
  stage.cards.slice(0, 2).map((card, index) => ({
    id: `${stage.id}-${index + 1}`,
    stageId: stage.id,
    stageTitle: stage.title,
    stageSubtitle: stage.subtitle,
    location: stage.location,
    situation: stage.situation,
    guideLine: stage.guideLine,
    lesson: stage.lesson,
    card,
  })),
);
