import type { AudienceChoice, Feature } from "./types";

export const audienceChoices = [
  {
    mode: "people",
    eyebrow: "한숨이 필요한 사람",
    title: "오늘의 마음을 내려놓으러 왔어요",
    description: "한숨을 남기고, 다른 사람의 한숨을 들으며 혼자가 아니라는 감각을 만나보세요.",
  },
  {
    mode: "builders",
    eyebrow: "함께 만들 사람",
    title: "이 감정 지도를 같이 만들고 싶어요",
    description: "제품의 문제 정의와 지도·오디오·실시간 집계에서 만날 기술적 도전을 확인해보세요.",
  },
] satisfies readonly AudienceChoice[];

export const peopleFeatures = [
  {
    title: "10초면 충분한 기록",
    description: "길게 설명하지 않아도 괜찮아요. 한숨을 녹음하고, 원한다면 짧은 글만 덧붙입니다.",
    accent: "record",
  },
  {
    title: "정확한 위치 대신 지역의 온도",
    description: "개인 좌표는 드러내지 않고, 지도에는 익명 핀과 지역구별 한숨 버블만 남깁니다.",
    accent: "map",
  },
  {
    title: "말 대신 건네는 공감",
    description: "다른 사람의 한숨을 듣고 조용히 공감할 수 있어요. 이번 주의 한숨도 함께 만납니다.",
    accent: "empathy",
  },
  {
    title: "불편한 순간에는 신고",
    description: "글과 녹음 모두 신고할 수 있고, 자동 필터가 놓친 콘텐츠는 운영 검토로 이어집니다.",
    accent: "safety",
  },
] satisfies readonly Feature[];

export const builderRoles = [
  {
    title: "클라이언트 개발자",
    summary: "앱과 웹 어디든, 녹음·지도·실시간 갱신이 끊김 없는 하나의 경험으로 이어지게 만듭니다.",
    build: [
      "한숨을 녹음하고, 녹음되는 소리가 파형으로 일렁이는 화면 만들기",
      "지도를 확대하면 핀이 늘어나고, 축소하면 지역구 버블로 모이는 지도 만들기",
      "핀이 수백 개가 되어도 버벅이지 않는 지도를 위한 화면 밖 렌더링 줄이기",
      "내 진짜 위치 대신 대략의 동네만 표시되도록 위치를 흐리는 처리",
      "끊긴 연결을 스스로 다시 잇고, 안 되면 조용히 다른 방식으로 바꾸는 갱신 로직",
      "탭을 나가면 쉬고, 돌아오면 바로 최신 상태를 보여주는 센스 있는 화면",
    ],
    gain: [
      "마이크·지도처럼 평소에 잘 안 다뤄보는 브라우저·기기 기능 경험",
      "데이터가 많아질수록 화면을 어떻게 가볍게 유지할지 고민한 경험",
      "끊기는 네트워크 앞에서도 묵묵히 동작하는 화면을 만든 경험",
      "실시간처럼 보이는 화면 뒤의 갱신 방식을 직접 고르고 비교한 경험",
    ],
    keywords: ["SwiftUI", "Jetpack Compose", "React", "AVAudioEngine", "Web Audio API", "MapKit", "Google Maps SDK", "SSE", "WebSocket", "Core Location"],
  },
  {
    title: "백엔드 개발자",
    summary: "음성·위치·집계·신고가 안전하고 확장 가능한 흐름으로 동작하게 만듭니다.",
    build: [
      "지도에 보이는 범위의 한숨만 빠르게 찾아주는 위치 기반 조회 만들기",
      "올라온 음성이 한숨에 가까운지 뒤에서 조용히 분석하는 흐름 만들기",
      "새 한숨이 올 때마다 순위가 바뀌는 지역구 랭킹 집계 만들기",
      "같은 사람이 공감을 여러 번 눌러도 한 번만 세는 장치 만들기",
      "신고가 쌓이면 먼저 숨기고 사람에게 넘기는 콘텐츠 관리 흐름 만들기",
      "화면을 통째로 다시 계산하지 않고 바뀐 지역만 알려주는 갱신 구조 만들기",
    ],
    gain: [
      "지도 위 데이터를 빠르게 찾는 위치 기반 검색 경험",
      "필터와 신고, 사람의 검토가 이어지는 콘텐츠 관리 시스템 경험",
      "정답이 없는 갱신 방식을 놓고 근거를 들어 선택한 경험",
      "개인정보를 지키는 규칙을 실제 데이터 구조로 옮겨본 경험",
    ],
    keywords: ["PostgreSQL", "PostGIS", "S3 호환 스토리지", "Presigned URL", "SSE", "메시지 큐", "Redis", "FCM", "APNs", "Rate Limiting"],
  },
] as const;

export const builderContracts = [
  "녹음된 소리의 크기와 한숨 여부를 어떻게 판단하고, 한숨이 아닌 소리는 어떻게 처리할지",
  "위치를 어느 정도까지 흐릴지, 동네는 어떤 기준으로 묶을지",
  "공개·검토 중·숨김·삭제, 콘텐츠의 상태를 어떻게 나눌지",
  "신고 사유를 어떻게 나누고, 처리는 어떤 순서로 보여줄지",
  "한숨 위치를 지도에 어느 정도로 정확하게 보여줄지",
  "순위가 바뀌었을 때 화면에 어디까지 알려줄지",
] as const;

export const builderChallenges = [
  {
    title: "지도는 필요한 만큼만",
    description: "현재 뷰포트 기반 조회, 줌 레벨별 집계, 클러스터링으로 데이터가 늘어도 지도를 가볍게 유지합니다.",
    accent: "viewport",
  },
  {
    title: "순위는 살아 움직이게",
    description: "초기에는 폴링으로 단순하게 시작하고, 트래픽과 요구가 커지면 SSE와 fallback을 비교합니다.",
    accent: "realtime",
  },
  {
    title: "오디오는 안전하게",
    description: "업로드·저장·지연 로딩을 분리하고, 한숨 판별과 신고가 함께 작동하는 운영 흐름을 설계합니다.",
    accent: "audio",
  },
  {
    title: "익명성은 제품의 계약",
    description: "로그인과 악용 방지는 유지하면서 개인정보를 최소화하고 공개 위치의 정밀도를 낮춥니다.",
    accent: "privacy",
  },
] satisfies readonly Feature[];
