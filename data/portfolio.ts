// 사이트에 보이는 모든 문구와 데이터는 이 파일에만 둡니다(컴포넌트에 직접 쓰지 않음).
// \u00a0 는 줄이 갈리면 어색한 말 묶음입니다("2시간 41분 만에" 등).

import { glueAll } from "./glue";

export interface PageLink {
  label: string;
  url: string;
}

/** 왼쪽 칸의 구역 이름. menu 가 있으면 구역 메뉴에도 나옵니다. */
export interface SectionInfo {
  id: string;
  title: string;
  menu?: string;
}

export interface FeaturedProject {
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  /** 숫자의 기준일과 출처. 숫자를 바꾸면 README · 이력서도 같은 값으로 */
  basis: string[];
  links: PageLink[];
  image: string;
  imageAlt: string;
}

export interface Story {
  title: string;
  situation: string;
  decision: string;
  result: string;
}

export interface Project {
  id: string;
  title: string;
  /** 카드 첫 줄: 무엇인지 */
  what: string;
  /** 카드 둘째 줄: 팀 · 수상 */
  meta: string;
  /** 카드 셋째 줄: 맡은 일 */
  part: string;
  /** 카드 끝줄: 누르기 전에 보이는 주요 기술 세 개(전체는 techStack) */
  mainStack: string[];
  period: string;
  team: string;
  role: string;
  overview: string;
  features: string[];
  learnings: string;
  achievement?: string;
  techStack: string[];
  /** 카드와 모달 머리의 대표 이미지 */
  image: string;
  /** 모달 머리의 로고 */
  icon: string;
  githubUrl?: string;
  liveUrl?: string;
  /** liveUrl 링크 문구 (체험이면 "체험해 보기", 영상이면 "시연 영상") */
  liveLabel?: string;
}

/** 연도 · 이름 · 설명 한 줄 */
export interface RecordRow {
  year: string;
  title: string;
  note: string;
}

export interface PortfolioData {
  profile: { name: string; role: string; photo: string; links: PageLink[] };
  /** 배열 한 칸이 한 줄 */
  hero: { title: string[]; intro: string[] };
  sections: Record<"maple" | "stories" | "projects" | "work" | "school" | "skills", SectionInfo>;
  maple: FeaturedProject;
  storyLabels: { situation: string; decision: string; result: string };
  stories: Story[];
  projects: Project[];
  others: { title: string; rows: RecordRow[] };
  work: { title: string; body: string }[];
  school: RecordRow[];
  skills: { label: string; items: string[] }[];
}

/** The text as written. Pages use portfolioData; page metadata uses this (no invisible joiners in titles). */
export const portfolioSource: PortfolioData = {
  profile: {
    name: "전주현",
    role: "풀스택 개발자",
    photo: "/IdPhoto.jpg",
    links: [
      { label: "이메일", url: "mailto:jeonjh0321@gmail.com" },
      { label: "GitHub", url: "https://github.com/JEONJOOHYUN" },
    ],
  },

  hero: {
    title: ["1,000명이 찾은 서비스를", "혼자 만들고 운영합니다."],
    intro: ["기획부터 개발, 배포, 사용자\u00a0대응까지 맡는", "풀스택 개발자 전주현입니다."],
  },

  sections: {
    maple: { id: "maple", title: "지금 운영 중", menu: "메이플" },
    stories: { id: "stories", title: "문제 해결", menu: "문제\u00a0해결" },
    projects: { id: "projects", title: "다른 프로젝트", menu: "프로젝트" },
    work: { id: "work", title: "일하는 방식", menu: "일하는\u00a0방식" },
    school: { id: "school", title: "학력 · 수상", menu: "학력 · 수상" },
    skills: { id: "skills", title: "쓰는 기술" },
  },

  maple: {
    title: "메이플 유틸리티",
    description: "메이플스토리의 숙제와 수익, 강화 기댓값을 한곳에서 보는 사이트입니다.",
    stats: [
      { label: "방문자", value: "1,034명" },
      { label: "가입 회원", value: "292명" },
      { label: "공개\u00a0뒤 개선", value: "53건" },
    ],
    basis: ["2026.12.11 공개\u00a0뒤 2주\u00a0기준", "방문자는 Microsoft\u00a0Clarity, 봇\u00a0제외"],
    links: [
      { label: "사이트 보기", url: "https://mautils.com" },
      { label: "GitHub", url: "https://github.com/JEONJOOHYUN/mautils" },
    ],
    image: "/projects/Mautils_home_20261224.webp",
    imageAlt: "메이플 유틸리티 홈 화면",
  },

  storyLabels: { situation: "상황", decision: "판단", result: "결과" },
  stories: [
    {
      title: "제보받은 문제를 고치며, 빠진\u00a05곳을 더\u00a0찾았습니다",
      situation: "공개 첫날\u00a0밤, 보상 정보가 빠졌다는 제보를\u00a0받았습니다.",
      decision: "제보받은\u00a0곳만 고치지\u00a0않고 전체를 다시\u00a0대조했습니다.",
      result: "빠진\u00a05곳까지 함께 채워, 2시간\u00a041분\u00a0만에 수정을\u00a0마쳤습니다.",
    },
    {
      title: "AI가 지난\u00a0결정을 잊지\u00a0않게 만들었습니다",
      situation: "AI\u00a0도구는 대화가 바뀌면 앞서 정한\u00a0것을 잊었습니다.",
      decision: "결정과 시행착오를 쌓는 지식\u00a0저장소 ‘Second\u00a0Brain’을 만들었습니다.",
      result: "Claude\u00a0Code와 Codex가 작업\u00a0전에 먼저 읽습니다. 8주\u00a0동안 문서 60여\u00a0개를 쌓았습니다.",
    },
    {
      title: "홍보 전에 감당할\u00a0수\u00a0있는 인원부터 쟀습니다",
      situation: "무료 서버로 첫\u00a0홍보를 앞두고\u00a0있었습니다.",
      decision: "방문 한\u00a0번의 서버 사용량을 재서 한도를 계산했습니다.",
      result: "하루 약\u00a0590명이라는 기준을 세우고, 서버비\u00a0없이 운영합니다.",
    },
    {
      title: "규정에 맞춰 회원의 인증\u00a0키를 서버에서\u00a0없앴습니다",
      situation: "넥슨 API\u00a0키를 암호화해 서버에\u00a0보관했습니다.",
      decision: "약관을 확인하고 넥슨에 문의한\u00a0뒤, 보관을 그만두기로\u00a0했습니다.",
      result: "키는 회원의 브라우저에만 남습니다. 기기마다 다시 입력하는 불편은 감수했습니다.",
    },
  ],

  projects: [
    {
      id: "nyamnyam-canvas",
      title: "냠냠캔버스",
      what: "아이 식습관 앱과 ESP32 무게\u00a0저울",
      meta: "졸업작품 · 2인\u00a0팀장",
      part: "웹과 기기\u00a0프로그램을 모두\u00a0맡았습니다.",
      mainStack: ["Next.js", "Supabase", "ESP32"],
      period: "2026.10 – 2026.11",
      team: "졸업작품(캡스톤디자인 2) · 2인 팀 팀장",
      role: "팀장으로 기획과 일정을 맡고, 웹 앱 전체와 ESP32\u00a0펌웨어, 저울 조립·보정까지 직접 했습니다.",
      overview:
        "아이가 밥을 먹으면 식판 아래 로드셀이 줄어든 무게를 재고, 먹은 만큼 화면 속 그림이 자라는 식습관 도우미입니다. 캐릭터가 말하며 응원하고, 그림은 절대 줄어들지 않아 아이에게는 칭찬만 들립니다. 발표가 끝나 서버는 정리했고, 저울 없이 체험하는 시연 모드는 지금도 열립니다.",
      features: [
        "무게만으로 식사 상태 판단: 빈 식판 → 음식 담김 → 먹는 중 → 끝남을 상태 머신으로 나누고 추가 배식·쏟음·배불러요를 처리",
        "아이 화면: 캐릭터 3종 × 테마 3종, 먹은 만큼 그림 조각이 7단계로 생기고 단계마다 음성으로 칭찬 (Motion + 직접 그린 SVG)",
        "기기 연동: ESP32 + HX711 + 5kg 로드셀이 Wi‑Fi로 무게를 보내면 Edge Function → Realtime으로 화면에 반영. HTTPS 페이지가 집 안 기기에 직접 붙지 못하는 문제를 이 구조로 해결",
        "시뮬레이터: 실제 기기와 같은 파이프라인(10Hz → 필터 → 전송 판단)이라 부품 없이 시험하고, 이걸로 체험 모드와 시연장용 무한 자동 시연을 만듦",
        "부모 화면: 로그인·PIN, 목표 설정, 식사 기록, 저울 등록·영점·보정 마법사",
        "저울 제작: 볼트로 다시 고정하고 보정해 10분 동안 흐름 0.5g 수준",
      ],
      learnings:
        "센서 값은 흔들리고 흐르기 때문에 필터와 유지 시간을 두고, 판단은 펌웨어보다 고치기 쉬운 웹 쪽에 모았습니다. 저울을 직접 조립하며 고정 방식에 따라 자리별로 −35%~+32%까지 틀어지는 걸 겪고 볼트로 다시 고정해 보정했습니다. 아이 앞에서는 그림이 줄거나 꾸중하는 말이 나오지 않게 하는 원칙을 먼저 정하고 기능을 맞췄습니다.",
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Motion",
        "Supabase Realtime",
        "Edge Functions",
        "ESP32",
        "Arduino",
      ],
      image: "/projects/Nyamnyam_img.png",
      icon: "/projects/Nyamnyam_icon.png",
      githubUrl: "https://github.com/JEONJOOHYUN/nyamnyam-canvas",
      // /play needs the real scale and /parent's DB was retired (2026-11-15); /demo runs on its own
      liveUrl: "https://nyamnyam-canvas.vercel.app/demo",
      liveLabel: "체험해 보기",
    },
    {
      id: "monoglyph",
      title: "MonoGlyph",
      what: "AI로 나만의 폰트를 만드는 서비스",
      meta: "3인\u00a0팀 · 한이음 장려상",
      part: "AI\u00a0모델 비교와 초기\u00a0화면을 맡았습니다.",
      mainStack: ["React", "TypeScript", "Tailwind\u00a0CSS"],
      period: "2025.04 – 2025.11",
      team: "3인 팀 프로젝트",
      role: "어떤 폰트 생성 모델을 쓸지 조사하는 역할을 맡아 MX\u2011Font·DeepVecFont 같은 오픈소스 모델을 비교하고, 몇 글자를 입력받아야 효율적인지 검토했습니다. 최종 파이프라인에는 MX\u2011Font가 쓰였습니다. 화면은 ChatGPT처럼 원하는 스타일을 대화하듯 입력하는 초기 화면과, 생성된 폰트를 확인·관리하는 관리자 페이지의 틀을 만들어 팀원에게 넘겼습니다.",
      overview:
        "사용자가 원하는 스타일의 폰트를 손쉽게 생성하고 조작할 수 있도록, 직관적인 UI/UX와 AI 기술을 결합한 맞춤형 폰트 생성 웹 서비스입니다.",
      features: [
        "폰트 생성 모델 리서치: MX\u2011Font, DeepVecFont 등 오픈소스 폰트 생성 모델을 조사·비교해 팀이 쓸 모델 후보를 정리 (최종 파이프라인은 MX\u2011Font 기반)",
        "입력 글자 수 검토: 적은 글자만 받아 전체 한글 글꼴을 만들기 위해 몇 글자를 입력받아야 효율적인지 검토",
        "초기 화면 구성: ChatGPT처럼 원하는 폰트 스타일을 대화하듯 입력하는 첫\u00a0화면의 틀을 만들어 팀원에게 전달",
        "관리자 페이지: 생성된 폰트를 확인하고 관리하는 관리자 화면의 틀 제작",
      ],
      learnings:
        "AI 서비스는 어떤 모델을 고르느냐에 따라 사용자에게 받아야 할 입력과 결과 품질, 전체 처리 흐름이 달라진다는 걸 모델을 비교하며 배웠습니다. 화면은 처음 구조를 잡아 팀원에게 넘기고 팀원이 이어서 개발하는 방식으로 협업했습니다.",
      achievement: "2025 한이음 드림업 공모전 창의도전형 장려상 수상",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Claude Agent", "Figma"],
      image: "/projects/Monoglyph_img.png",
      icon: "/projects/Monoglyph_icon.png",
      githubUrl: "https://github.com/JEONJOOHYUN/MonoGlyph",
      liveUrl: "https://www.youtube.com/watch?v=NnAXeprRV0w",
      liveLabel: "시연 영상",
    },
    {
      id: "typonic",
      title: "Typonic",
      what: "코드 타자 연습 플랫폼",
      meta: "4인\u00a0팀 · 학과 최우수",
      part: "화면 구현과 입력 최적화를 맡았습니다.",
      mainStack: ["Next.js", "TypeScript", "Tailwind\u00a0CSS"],
      period: "2025.04 – 2025.11",
      team: "4인 팀 (FE 2명, BE 2명)",
      role: "Figma 시안을 기반으로 반응형 화면을 구현했고, 특히 키보드 입력마다 화면이 즉시 갱신돼야 하는 타자 연습 특성상 불필요한 리렌더링을 줄이는 상태 최적화 로직을 직접 작성했습니다.",
      overview:
        "사용자 친화적인 UI/UX를 통해 누구나 손쉽게 코드 및 커스텀 텍스트 연습이 가능한 AI 기반 타자 연습 웹 플랫폼입니다.",
      features: [
        "실시간 타자 상태 관리 및 상호작용: 키보드 입력에 맞춰 타자 속도, 오타율을 실시간 계산하고 지연 없이 렌더링하도록 상태 최적화",
        "픽셀 퍼펙트 반응형 UI: Figma 디자인을 바탕으로 Tailwind CSS로 다양한 디바이스에 맞는 반응형 UI 구현",
        "맞춤형 연습 데이터 렌더링: 서버에서 받은 코딩 연습용 텍스트 데이터를 연습하기 편한 UI 컴포넌트로 구조화",
        "AI 툴링을 통한 생산성 향상: AI 코딩 도구로 반복적인 레이아웃·보일러플레이트 코드 생성 자동화",
      ],
      learnings:
        "빠른 키보드 입력에도 화면이 즉각적으로 업데이트되어야 했기에, 불필요한 리렌더링을 줄이며 React 상태를 효율적으로 관리하고 렌더링을 최적화하는 경험을 쌓았습니다. AI 에이전트로 확보한 시간을 타이핑 시각적 피드백과 UI/UX 디테일을 다듬는 데 투자했습니다.",
      achievement: "학과 최우수 프로젝트 선정",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "OpenAI API", "Figma"],
      image: "/projects/Typonic_img.png",
      icon: "/projects/Typonic_icon.png",
      githubUrl: "https://github.com/JEONJOOHYUN/Typonic-Front",
      liveUrl: "https://www.youtube.com/watch?v=EQWMjf3YXiU",
      liveLabel: "시연 영상",
    },
  ],

  others: {
    title: "그 밖에 만든 것",
    rows: [
      {
        year: "2026",
        title: "Wishes · 축의금 방명록 태블릿\u00a0앱",
        note: "가족 결혼식에서 실사용, 기록\u00a0222건",
      },
    ],
  },

  work: [
    {
      title: "결정과 책임은 제가 맡습니다",
      body: "Claude\u00a0Code가 구현하고 Codex가 리뷰합니다. 무엇을 만들지 정하고 결과를 확인하는 일은 직접\u00a0합니다.",
    },
    {
      title: "검사를 통과해야 배포합니다",
      body: "계산 검사가 하나라도 실패하면 배포되지\u00a0않습니다.",
    },
  ],

  school: [
    {
      year: "2026 – 27",
      title: "대림대학교 스마트소프트웨어학과 전공심화",
      note: "학점 4.11\u00a0/\u00a04.5 · 2027.02\u00a0졸업예정",
    },
    {
      year: "2021 – 26",
      title: "대림대학교 응용소프트웨어학과 전문학사",
      note: "학점 4.21\u00a0/\u00a04.5",
    },
    { year: "2025", title: "한이음 드림업 공모전 장려상", note: "MonoGlyph · 창의도전형" },
    {
      year: "2024 – 25",
      title: "학과 최우수 프로젝트 3회",
      note: "Typonic, StudySwipe(React\u00a0Native), Zombuilder",
    },
  ],

  skills: [
    { label: "기술", items: ["React", "Next.js", "TypeScript", "Tailwind\u00a0CSS", "shadcn/ui"] },
    { label: "서비스 · 도구", items: ["Supabase", "Vercel", "GitHub\u00a0Actions", "Git"] },
  ],
};

/** What the pages show: the same text with "·" and "~" kept from starting a line (see glue.ts). */
export const portfolioData: PortfolioData = glueAll(portfolioSource);
