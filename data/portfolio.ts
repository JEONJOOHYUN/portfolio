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
  /** 무엇인지 쉬운 말로 두세 문장 */
  overview: string;
  /** 맡은 일, 한 줄에 하나 */
  work: string[];
  /** 배운 점 한 문장 */
  learnings: string;
  achievement?: string;
  techStack: string[];
  /** 카드와 모달 머리의 대표 이미지 */
  image: string;
  /** 모달 머리의 로고 */
  icon: string;
  githubUrl?: string;
  /** 저장소에 일부 코드만 있을 때의 링크 문구(없으면 "GitHub") */
  githubLabel?: string;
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
    description: "게임 메이플스토리에서 할\u00a0일과 수익, 장비 강화에 드는 평균 비용을 한곳에서 보는 사이트입니다.",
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
      decision: "제보받은\u00a0곳만 고치지\u00a0않고 전체\u00a0보상을 다시\u00a0대조했습니다.",
      result: "빠진\u00a05곳까지 함께 채워, 2시간\u00a041분\u00a0만에 수정을\u00a0마쳤습니다.",
    },
    {
      title: "AI가 지난\u00a0결정을 잊지\u00a0않게 만들었습니다",
      situation: "AI\u00a0도구는 대화가 바뀌면 앞서 정한\u00a0것을 잊었습니다.",
      decision: "결정과 시행착오를 쌓는 지식\u00a0저장소 ‘Second\u00a0Brain’을 만들었습니다.",
      result: "Claude\u00a0Code와 Codex가 작업\u00a0전에 먼저 읽습니다. 8주\u00a0동안 문서 60여\u00a0개를 쌓았습니다.",
    },
    {
      title: "홍보 전에 감당할\u00a0수\u00a0있는 방문\u00a0수부터 계산했습니다",
      situation: "무료 서버로 첫\u00a0홍보를 앞두고\u00a0있었습니다.",
      decision: "방문 한\u00a0번의 서버 사용량을 재서 한도를 계산했습니다.",
      result: "비회원\u00a0기준 하루 방문 약\u00a0590회까지 무료로 감당할\u00a0수\u00a0있다는 답을 얻었고, 지금도 서버비\u00a0없이 운영합니다.",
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
      team: "졸업작품, 2인 팀 팀장",
      overview:
        "아이가 밥을 먹은 만큼 화면 속 그림이 자라는 식습관 앱입니다. 식판 아래 저울이 줄어든 무게를 잽니다. 지금은 저울 없이 체험할 수 있습니다.",
      work: [
        "팀장으로 기획과 일정을 맡고, 웹\u00a0앱과 저울 프로그램을 모두 만들었습니다.",
        "무게 변화만으로 먹는\u00a0중인지 다\u00a0먹었는지 구분했습니다.",
        "물건을 올린 자리에 따라 무게가 최대\u00a035%까지 틀리게 나오던 저울을 다시 고정하고 보정했습니다.",
      ],
      learnings: "센서 값은 늘 흔들려서, 값이 안정된 뒤에 판단해야 한다는 것을 배웠습니다.",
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
      part: "AI\u00a0모델 비교와 관리자\u00a0화면을 맡았습니다.",
      mainStack: ["Next.js", "TypeScript", "Tailwind\u00a0CSS"],
      period: "2025.04 – 2025.11",
      team: "3인 팀 프로젝트",
      overview:
        "원하는 스타일을 글로 적으면 AI가 한글 폰트를 만들어 주는 웹 서비스입니다.",
      work: [
        "생성된 폰트를 확인하고 관리하는 관리자\u00a0화면을 처음부터 끝까지 만들었습니다.",
        "스타일을 채팅처럼 입력하는 첫\u00a0화면은 기본\u00a0틀을 만들어 팀원에게 넘겼습니다.",
        "폰트 생성 모델을 비교해 후보를 정리했고, 팀은 그중 MX\u2011Font를 썼습니다.",
        "폰트를 만들\u00a0때 글자를 몇\u00a0개 입력받아야 하는지 검토했습니다.",
      ],
      learnings: "어떤 AI 모델을 쓰느냐에 따라 화면에서 받아야 할 입력도 달라진다는 것을 배웠습니다.",
      achievement: "2025 한이음 드림업 공모전 창의도전형 장려상 수상",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "OpenAI API", "Figma"],
      image: "/projects/Monoglyph_img.png",
      icon: "/projects/Monoglyph_icon.png",
      githubUrl: "https://github.com/JEONJOOHYUN/MonoGlyph",
      githubLabel: "GitHub (ML\u00a0코드)",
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
      team: "4인 팀 (프론트엔드\u00a02명, 백엔드\u00a02명)",
      overview:
        "프로그래밍 코드로 타자 연습을 하는 웹 서비스입니다. 원하는 글을 넣어 연습할 수도 있습니다.",
      work: [
        "프론트엔드 2명 중 한\u00a0명으로, 시안을 보고 화면 크기에 맞춰 바뀌는 화면을 만들었습니다.",
        "타자를 칠 때마다 속도와 오타율이 바로 보이게 했습니다.",
        "빠르게 쳐도 느려지지 않도록 바뀐 부분만 다시 그리게 했습니다.",
      ],
      learnings: "입력이 잦은 화면일수록 다시 그리는 부분을 줄여야 빠르다는 것을 배웠습니다.",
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
      body: "구현에는 Claude\u00a0Code를, 코드\u00a0리뷰에는 Codex를 씁니다. 무엇을 만들지 정하고 결과를 확인하는 일은 직접\u00a0합니다.",
    },
    {
      title: "검사를 통과해야 배포합니다",
      body: "테스트나 빌드가 하나라도 실패하면 배포되지\u00a0않습니다.",
    },
  ],

  school: [
    {
      year: "2026 – 27",
      title: "대림대학교 스마트소프트웨어학과 전공심화",
      note: "학점 4.16\u00a0/\u00a04.5 · 2027.02\u00a0졸업\u00a0예정",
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
    { label: "서비스 · 도구", items: ["Supabase", "PostgreSQL", "Vercel", "GitHub\u00a0Actions", "Git"] },
  ],
};

/** What the pages show: the same text with "·" and "~" kept from starting a line (see glue.ts). */
export const portfolioData: PortfolioData = glueAll(portfolioSource);
