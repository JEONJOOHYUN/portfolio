# Decisions — portfolio

> handoff 의 "정해진 결정" 상세. 2026-12-08 handoff 정리 때 원문 그대로 옮김(이름 바뀐 곳 · 깨진 표기 2곳만 고침). 새 결정은 여기에 쓰고 handoff 에는 한 줄만.

- **폰트**: Paperlogy 9굵기 self-host (`fonts/Paperlogy`, `next/font/local`, 변수 `--font-paperlogy`) + 한글 폴백 스택.
  예전 Geist 는 한글 글리프가 없어 배포 후 tofu(□)가 났다.
- **다크모드**: next-themes `attribute="class"` + Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *))`.
- **한글 줄바꿈**: body 에 `word-break: keep-all` ("전주현입니/다." 같은 음절 단위 끊김 방지).
- **반응형 (2026-10-02, gfactory.ai 참고)**: 제목 `clamp()` 유동 크기, 모바일 원형 햄버거 + 48px 메뉴 항목,
  주요 버튼 h-12, 상세 모달은 모바일 바텀시트. 카드 배치는 아래 "프로젝트 4장 (2026-11-26)".
- **애니메이션은 순수 CSS (2026-10-02, maple-mvp.com 참고)** — Framer Motion 제거로 JS(gzip) 240KB → 200KB.
  - `styles/globals.css` 의 `@theme`: `animate-rise`(등장) / `animate-sheen`(빛 훑기, hover) / `animate-ping-soft`(상태 점).
  - 스크롤 등장: 요소에 `data-reveal` (지연은 `style={{ "--d": "80ms" }}`), `app/page.tsx` 맨 끝의
    `<RevealObserver/>` 가 IntersectionObserver 로 `data-revealed` 를 붙인다.
    숨김은 `html.reveal-ready` 일 때만 → JS 가 없거나 실패해도 콘텐츠는 보인다. 로드 시 이미 화면 안인 요소는 바로 표시.
  - `data-reveal` 은 transition/transform/opacity 유틸리티가 **없는 래퍼에만** 붙인다(전역 규칙이 레이어 밖이라 덮어씀).
    예: `ProjectCard` 는 바깥 div 에 reveal, 안쪽 button 에 hover 모션.
  - `prefers-reduced-motion` 존중, 인쇄 시 reveal 요소 강제 표시.
  - reveal 요소 안의 `absolute` 자식은 **그 reveal 요소 자신을 기준(`relative`)으로** 배치한다. 애니메이션 중 `transform` 이
    붙으면 그 요소가 기준 상자가 돼, 바깥 기준으로 배치한 자식이 잠깐 튄다(경력 타임라인 아이콘 버그, 2026-10-02 수정).
- **ProjectModal**: 2026-11-26 부터 기본 `<dialog>`(`showModal()`) — 포커스 가두기 · 뒤 페이지 막기 · 닫으면 누른 카드로 포커스 복귀는 브라우저가.
  dialog 는 화면 전체 · 투명 backdrop 이고 어두운 층과 시트는 안에서 그대로 그림. Esc 는 `cancel` 을 막고 닫히는 움직임 뒤 `close()` →
  `close` 이벤트에서 언마운트. 스크롤 잠금은 `html:has(dialog:modal)`(globals.css, Workspace 모달과 같이). Tab 이 마지막 링크 뒤 브라우저
  주소창으로 가는 건 기본 동작(뒤 페이지로는 안 감). `entered`(마운트 다음 프레임에 true) / `closing` 두 상태로 CSS transition 제어, 220ms 뒤 닫음.
  과거 Framer `AnimatePresence` 의 exit 가 끝나지 않아 모달이 안 닫히던 버그가 있었다.
- **모달 이미지 로딩 (2026-10-02)**: `next/image` 에 `fill` 만 주고 `sizes` 를 빼면 `100vw` 로 계산돼 40px 아이콘도
  1080px↑ 를 받는다 → 아이콘은 `width/height=40`, 히어로는 `HERO_SIZES`. 둘 다 `loading="eager"`(모달은 열린 뒤에야
  마운트되므로 lazy 는 늦게 뜰 뿐). 카드 `onPointerEnter`/`onFocus` 에서 `preloadProjectImages()` 가 `getImageProps`
  로 **같은 srcset/sizes** 를 미리 받아, 모달이 열릴 때는 메모리에서 바로 그린다.
  전체 화면 오버레이의 `backdrop-blur` 는 페이드 중 매 프레임 블러를 다시 계산해 버벅여서 뺐다.
  `html { scrollbar-gutter: stable }` — 모달의 스크롤 잠금 때 스크롤바가 사라지며 페이지가 옆으로 밀리지 않게.
- **커서 꼬리 (2026-10-02, gfactory.ai 커서 느낌)**: `components/CursorTrail.tsx`, 루트 레이아웃(`app/layout.tsx`)에 있어 홈·`/pdf` 모두 적용.
  시스템 커서는 그대로 두고, 10px 점 10개가 꼬리처럼 따라오며 뒤로 갈수록 작고 옅어진다. 멈추면 꼬리가 포인터로
  모였다가(약 0.65초) 페이드아웃, 창 밖으로 나가면 숨김. 흰 점 + `mix-blend-mode: difference` 라 라이트=검정,
  다크=흰색, 스크린샷 위=반전. 호버 상태 변화·문구는 없다(카드에 이미 호버 반응이 있어 사용자가 빼자고 함).
  위치는 React state 를 거치지 않고 rAF 루프가 각 점의 `transform` 에 직접 쓴다(점마다 앞 점을 lerp, 모이면 루프 정지).
  "애니메이션은 CSS 만" 규칙의 유일한 예외 — 포인터 좌표는 CSS 로 못 받는다. 라이브러리는 없다.
  `(hover: hover) and (pointer: fine)` 에서만, `prefers-reduced-motion` 이면 아예 동작 안 함, 인쇄 시 숨김.
  검증 팁: 가려진 Chrome 창은 rAF 가 초당 1번 수준 → `window.requestAnimationFrame` 을 큐로 바꿔 수동으로 프레임을 돌린 뒤
  스크린샷. 스크린샷 도구가 포인터를 창 밖으로 빼서 `pointerleave` 로 숨겨질 수 있다.
- **Navbar 섹션 링크는 `/#about` 형태의 일반 `<a>`**. next/link 는 다른 페이지(/pdf)에서 넘어올 때 해시로 스크롤하지 않는다.
  `/pdf` 링크만 `<Link>`.
- **ScrollToHash**: Next 가 하이드레이션 뒤 스크롤을 리셋해 `/#projects` 진입 위치를 잃는 문제 보정.
  `behavior: "instant"` — 전역 `scroll-behavior: smooth` 때문에 `"auto"` 를 주면 애니메이션이 돼 버린다.
- **/pdf**: 화면에서는 다크모드를 따르고, 인쇄할 때는 `.pdf-page` 규칙으로 항상 밝게. Navbar/Footer 는 `print:hidden`.
- **Hero 상태 배지**: `hero.status` ("새로운 기회를 찾고 있어요") + 초록 ping 점. 취업이 되면 문구를 바꾸거나 지운다.
- shadcn/ui 미도입 — 도입 기준은 `C:\dev\CLAUDE.md` 3절.
- **자기소개·AI 도구 (2026-10-16)**: `about.summary` 는 **문단 배열(`string[]`)** — 사용자의 사람인 마이 커리어 문장을 사이트용으로 축약
  (같은 날 사용자 요청: 길이 축약, "아키텍처 설계 전담" → "구조 설계와 구현을 맡아", "바이브 코딩" 표현은 사이트에서 뺌).
  홈·`/pdf` 둘 다 map 으로 문단을 그린다. AI 묶음은 `AI / 개발 환경`: Claude Code·Codex·Orca·OpenAI API.
  **Cursor(에디터)는 사용자 요청으로 사이트·README 에서 전부 제거** (지난 프로젝트 문장은 "AI 에이전트"/"AI 코딩 도구"로 바꿈,
  MonoGlyph 의 Claude Agent 배지는 유지).
- **Workspace 스크린샷 (2026-11-26 교체)**: `about.workspace`(이미지·크기·alt·캡션), 파일 `public/workspace/orca-workspace.webp`(1574×859,
  사용자가 준 Orca 화면). **민감한 것만 가린다**(사용자, 2026-11-26 — 처음엔 전부 가렸다가 "너무 가렸다"로 A안 = 비교 https://claude.ai/artifact/YYaxs95ZjbYyEtFzKFXAtw, 2026-11-26 삭제됨):
  파일 경로 줄(Windows 사용자 이름) · 상태줄(사용량 · 리셋 시각 · 비용 · 권한 모드) · 왼쪽 프로젝트/세션 목록(비공개 저장소 이름) · 아래 사용량 줄만
  sharp `extract → blur(10) → composite`. 대화와 파일 트리(이름만)는 보이게 둔다. 바꿀 때도 같은 기준.
  누르면 **모달로 크게**(`components/WorkspaceFigure.tsx`, 사용자 요청 — 새 탭 대신): 브라우저 기본 `<dialog>` + `showModal()` 이라 포커스 가두기 ·
  Esc · 뒤 페이지 막기 · 닫은 뒤 썸네일로 포커스 복귀를 브라우저가 함(shadcn 안 들임). 바깥 클릭으로 닫힘, 열려 있는 동안 `html` 스크롤 잠금,
  열고 닫을 때 0.96 → 1 + 배경 어둡게(`.lightbox`, globals.css, `@starting-style` · `allow-discrete`). 큰 사진은 열 때만 그림.
  닫기 버튼은 사진 **바깥 위**(사진 속 Orca 창 닫기 ×와 헷갈려서) — 사진 높이는 `100dvh - 7rem` 까지라 낮은 가로 화면에서도 버튼이 보임(Codex 지적).
- **테마 전환 = 메이플 대시보드와 같은 방식 (2026-11-26, 사용자)**: `components/theme-transition.ts`(메이플에서 옮김) — 바꾸는 순간 모든 색이 한 프레임에
  (`theme-switching`), view transition 이 되는 브라우저는 토글 자리에서 원이 퍼지며(라이트) / 모여들며(다크) 바뀜 + 토글에서 부드러운 빛(메이플은 주황,
  여기는 흰빛). 해·달 아이콘은 겹쳐 두고 크기 · 흐림으로 교차. 움직임 줄이기면 즉시. next-themes `disableTransitionOnChange` 는 뺐다(토글 움직임까지 끊겨서).
- 메이플 아이콘 = 메이플 저장소 `app/icon.png`(새 버섯 로고)를 128px 로 → `MapleDashboard_icon.png`(옛 jpg 지움). 메이플 로고가 바뀌면 같이.
- (2026-11-26) Wishes 카드 관련 결정과 지난 TODO 원문은 [history.md](history.md) 로 옮김.
- **카드 상태 배지 (2026-10-16)**: `project.status = { label, live }` — 메이플 "운영 중"(live = 초록 점 깜빡임), 냠냠 "졸업작품 · 체험 가능",
  팀 프로젝트 2개 "시연 영상"(회색 점). 배지는 **스크린샷 위가 아니라 제목 위**(스크린샷 왼쪽 위에 두니 Wishes 앱 로고를 가렸다).
  모달 버튼·`/pdf` 링크 문구는 `project.liveLabel`("사이트 보기"/"시연 영상", 없으면 "데모 보기").
  팀 프로젝트는 백엔드가 팀원 담당·API 비용이 있어 재배포하지 않고 시연 영상 + GitHub 로 둔다(사용자 동의).

- **프로젝트 4장 (2026-11-26, 사용자 결정)**: 순서 메이플 유틸리티(옛 이름 메이플 대시보드) → 냠냠캔버스 → MonoGlyph → Typonic. 배치 = 시안 C
  "대표 1 + 3열"(`ProjectCard` 의 `lead`): 첫 카드는 md↑ 2:1 오버레이 카드, 나머지 3장은 md↑ 한 줄 3열 타일(사진 위·글 아래,
  "자세히 보기"를 `mt-auto` 로 바닥에 맞춰 세 장의 끝줄 일치). md 미만은 전부 타일 한 줄씩. 시안 캔버스 https://claude.ai/artifact/48XU1wJgXymLgA7Fm9oBbW (2026-11-26 삭제됨).
  StudySwipe·Zombuilder·Wishes 카드는 **데이터에서 지움**(숨김 표시는 Projects 가 클라이언트 컴포넌트라 안 보이는 글도 번들에 실려서),
  StudySwipe·Zombuilder 는 경력 타임라인에 남기고 `TimelineItem.icon` 으로 로고만 준다. Wishes 는 2026-11-26 운영 종료 → 타임라인 한 줄만
  (링크·화면·실데이터 없음). CampusBrain 은 넣지 않는다(사용자 결정, 배포 일시 정지).
- **직무 표기 (2026-12-08, 사람인 이력서와 맞춤 — brain `job-search` "(2026-12-08) 사람인 이력서 하나로 정리")**: `hero.role` = "Full-Stack Developer"(사이트 영어 표기 "About Me" 처럼 단어마다 대문자), 한 줄 소개는 "AI" 대신 Claude Code·Codex 이름으로 작업 방식을 보임(사람인 제목에서 AI 를 뺀 이유와 같음). `about.summary` = 이력서 간략 소개를 화면용으로 줄인 3문단(569 → 424자, 사용자 "소개 길어도 괜찮으려나" → 한 줄 소개 · 스킬 · Workspace 설명과 겹치는 "풀스택 개발자입니다" · Orca · CLAUDE.md · 인수인계 문서를 뺌, 사실은 더하지 않음). 이력서 원문은 사람인 · brain `job-search`. 스킬은 지금 쓰는 13개 + Orca 를 **3묶음**(웹 · 백엔드 · 배포 · 테스트 · AI · 개발 환경) — 4묶음이면 About 2열 칸에서 Workspace 사진이 혼자 남음. 여러 단어 이름("Claude Code" · "South Korea" · "GitHub Actions" · "Tailwind CSS" · "메이플 유틸리티" · "second brain")은 데이터에 `\u00a0` 로 묶음(375px 에서 "South⏎Korea" 등이 갈렸음). 타임라인 팀 프로젝트 "프론트엔드 …" 설명은 사실이라 그대로.
- **냠냠캔버스 링크**: `/demo`("체험해 보기")만. `/play` 는 실물 저울 없이 진행 안 되고 `/parent` 는 DB 은퇴(2026-11-15)로 로그인 불가.
  제출 영상 링크는 **넣지 않는다**(2026-12-07 사용자 — 학과가 언제 올릴지 모름). 카드 사진은 headless(소리 끔)로
  `/demo` 를 찍고 앱 버튼·%를 지운 그림(모달 닫기 버튼과 겹쳐서).
- **디테일 규칙 (2026-11-26, jakub 스킬 5개 = `.claude/skills/`, 메이플에서 복사, MIT, git 에는 안 올림)**: 점검 목록 아티팩트
  https://claude.ai/artifact/3voepQ82LTSWW2kGFfj2Eb (2026-11-26 삭제됨) 의 1~12 반영. 누르는 곳 40px↑(테마 h-10, 푸터·메뉴·이름 링크), 테마 전환은
  메이플식 전환(아래), 누름은 전부 `active:scale-[0.96]`(움직임 줄이기면 없음, globals.css), 카드 깊이는 `shadow-card*`(@theme)
  + 투명 테두리, 작업 화면은 outline 검정/흰색 10%, 본문 `text-pretty`·제목 `text-balance`, 둥근 따옴표·기간 en dash(–), 기술 배지 hover 없음,
  `scroll-padding-top`(헤더 73px), 모달 `overscroll-contain`, hover 로만 보이는 것은 `can-hover:` 변형(터치에선 항상 보임).
  13번(모달 포커스)도 같은 날 반영: ProjectModal 을 기본 `<dialog>` + `showModal()` 로(아래 ProjectModal).

## 2026-12-24 개편 (위의 옛 결정 중 글꼴 · Hero · 카드 배치 · 스킬 묶음 · Workspace 사진 · 상태 배지는 여기로 바뀜)

- **구성**: 첫 문장 → 메이플(숫자 3개 + 기준일) → 문제 해결 4개 → 다른 프로젝트 3장 + Wishes 한 줄 → 일하는 방식 → 학력 · 수상 → 쓰는 기술. 구역 이름은 왼쪽 160px 칸, 본문 최대 1080px(`components/Section.tsx`).
  About · Experience 구역 · Navbar · Footer · 전화 버튼 · 상태 배지 · Orca 작업 사진 · 메이플 상세 글(기능 8줄)은 뺐다.
- **숫자의 기준**: 방문자 = Clarity "지난 14일"(2026-12-11 0시부터, 봇 제외 — 공개 시각 22시부터만 세면 1,026), 가입 회원 = 관리자 2 제외, 공개 뒤 개선 = 공개 업데이트 기록 v1.1.0 ~ v1.3.0 줄 수. 사이트 · README 를 같은 값 · 같은 기준일로.
- **색**: 역할 이름 토큰(`--page` `--raised` `--ink` `--ink-soft` `--line` `--accent`, globals.css). 컴포넌트에 zinc · hex 를 쓰지 않는다. 글자 대비 라이트 5.04 · 다크 7.36 이상.
- **글꼴**: SUIT Variable 한 파일(`fonts/SUIT`, OFL). Paperlogy 9개(6.1MB) · Geist Mono 는 지움.
- **구역 메뉴**(`JumpMenu`): 1240px(`wide`) 이상 = 오른쪽 세로, 그 아래 = 맨 위 한 줄. 켜짐은 직접 계산 — `:target-current` 는 큰 화면에서 끝 구역이 위까지 못 올라가 옆 구역이 켜졌다.
  누른 구역은 사용자가 스크롤해 벗어날 때까지 켜 두고, 손으로 내릴 때는 기준선이 끝에서 화면 바닥까지 내려가 모든 구역이 한 번씩 켜진다. /pdf 에서 `/#…` 로 올 때 다시 스크롤하는 일(옛 ScrollToHash)도 여기.
  굵어지는 글자 폭은 `data-label` 로 미리 잡아 줄이 흔들리지 않는다. 넓은 화면의 `mt-[300px]` = Hero 높이라 Hero 글자 크기를 바꾸면 같이 고친다.
- **문제 해결** = `<details>`, 첫 번째만 펼침. /pdf 와 인쇄에서는 전부 펼침(`.story::details-content`).
  여닫는 움직임 = 메이플 `Reveal` 과 같은 값을 CSS 로만(사용자 2026-12-24): 높이 `0fr ↔ 1fr` 열 때 0.3초 · 닫을 때 0.2초, 글은 12px + 흐림 4px(0.3 · 0.15초), `+` · `−` 는 `SwapIcon` 처럼 겹쳐서 교차.
  처음부터 열린 항목(`data-still`)은 누르기 전까지 움직이지 않는다. `*` 규칙은 `::details-content` 에 안 닿아 움직임 줄이기는 따로 끈다. 확인 = `_work/portfolio-check/v2/story.mjs` · `first.mjs`.
- **프로젝트 카드** = 제목 · 글은 그냥 글이고 "자세히 보기" 버튼의 `::after` 가 카드 전체를 덮는다. 모달과 /pdf 의 본문은 `ProjectDetails` 하나. 데이터는 props 로 넘긴다(클라이언트 파일이 `data/portfolio.ts` 전체를 import 하지 않게).
- **인쇄**: 다크에서 저장해도 밝게 — 토큰을 다시 정하고 `html { color-scheme: light !important }`(next-themes 가 인라인으로 넣은 dark 가 남으면 종이 여백이 까맣게 나옴). `body { zoom: 0.75 }` = 종이에서 약 9pt.
- **기술 목록**은 배지 없이 글씨 한 줄, 설명할 수 있는 것만(Vitest · Playwright 뺌).
- 무게(1440px 홈): 받는 양 2,488 → 849KB, 요소 275 → 225개, 높이 4,708 → 2,097px.
