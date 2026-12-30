# Decisions — portfolio

> handoff 의 "정해진 결정" 상세. 2026-12-08 handoff 정리 때 원문 그대로 옮김(이름 바뀐 곳 · 깨진 표기 2곳만 고침). 새 결정은 여기에 쓰고 handoff 에는 한 줄만.
> 개편(2026-12-24)으로 바뀐 옛 결정 원문 = [history.md](history.md) 맨 아래.

- **다크모드**: next-themes `attribute="class"` + Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *))`.
- **한글 줄바꿈**: body 에 `word-break: keep-all` ("전주현입니/다." 같은 음절 단위 끊김 방지).
- **애니메이션은 순수 CSS (2026-10-02, maple-mvp.com 참고)** — Framer Motion 제거로 JS(gzip) 240KB → 200KB.
  - `styles/globals.css` 의 `@theme`: `animate-rise`(등장). 빛 훑기 · 맥박은 2026-12-24 개편 때 뺌.
  - 스크롤 등장: 요소에 `data-reveal` (지연은 `style={{ "--d": "80ms" }}`), `app/page.tsx` 맨 끝의
    `<RevealObserver/>` 가 IntersectionObserver 로 `data-revealed` 를 붙인다.
    숨김은 `html.reveal-ready` 일 때만 → JS 가 없거나 실패해도 콘텐츠는 보인다. 로드 시 이미 화면 안인 요소는 바로 표시.
  - `data-reveal` 은 transition/transform/opacity 유틸리티가 **없는 래퍼에만** 붙인다(전역 규칙이 레이어 밖이라 덮어씀).
    지금은 `components/Section.tsx` 의 구역 이름과 내용 칸 둘에만 붙는다. 페이지를 떠날 때 `reveal-ready` 를 지운다 — 남으면 홈에서 PDF 링크로 갔을 때 본문이 안 보인다.
  - `prefers-reduced-motion` 존중, 인쇄 시 reveal 요소 강제 표시.
  - reveal 요소 안의 `absolute` 자식은 **그 reveal 요소 자신을 기준(`relative`)으로** 배치한다. 애니메이션 중 `transform` 이
    붙으면 그 요소가 기준 상자가 돼, 바깥 기준으로 배치한 자식이 잠깐 튄다(경력 타임라인 아이콘 버그, 2026-10-02 수정).
- **ProjectModal**: 2026-11-26 부터 기본 `<dialog>`(`showModal()`) — 포커스 가두기 · 뒤 페이지 막기 · 닫으면 누른 카드로 포커스 복귀는 브라우저가.
  dialog 는 화면 전체 · 투명 backdrop 이고 어두운 층과 시트는 안에서 그대로 그림. Esc 는 `cancel` 을 막고 닫히는 움직임 뒤 `close()` →
  `close` 이벤트에서 언마운트. 스크롤 잠금은 `html:has(dialog:modal)`(globals.css). Tab 이 마지막 링크 뒤 브라우저
  주소창으로 가는 건 기본 동작(뒤 페이지로는 안 감). `entered`(마운트 다음 프레임에 true) / `closing` 두 상태로 CSS transition 제어, 220ms 뒤 닫음.
  과거 Framer `AnimatePresence` 의 exit 가 끝나지 않아 모달이 안 닫히던 버그가 있었다.
- **모달 이미지 로딩 (2026-10-02)**: `next/image` 에 `fill` 만 주고 `sizes` 를 빼면 `100vw` 로 계산돼 40px 아이콘도
  1080px↑ 를 받는다 → 아이콘은 `width/height=40`, 히어로는 `HERO_SIZES`. 둘 다 `loading="eager"`(모달은 열린 뒤에야
  마운트되므로 lazy 는 늦게 뜰 뿐). 카드 `onPointerEnter`/`onFocus` 에서 `preloadProjectImages()` 가 `getImageProps`
  로 **같은 srcset/sizes** 를 미리 받아, 모달이 열릴 때는 메모리에서 바로 그린다.
  전체 화면 오버레이의 `backdrop-blur` 는 페이드 중 매 프레임 블러를 다시 계산해 버벅여서 뺐다.
  `html { scrollbar-gutter: stable }` — 모달의 스크롤 잠금 때 스크롤바가 사라지며 페이지가 옆으로 밀리지 않게.
- shadcn/ui 미도입 — 도입 기준은 `C:\dev\CLAUDE.md` 3절.
- **테마 전환 = 메이플 대시보드와 같은 방식 (2026-11-26, 사용자)**: `components/theme-transition.ts`(메이플에서 옮김) — 바꾸는 순간 모든 색이 한 프레임에
  (`theme-switching`), view transition 이 되는 브라우저는 토글 자리에서 원이 퍼지며(라이트) / 모여들며(다크) 바뀜 + 토글에서 부드러운 빛(메이플은 주황,
  여기는 흰빛). 해·달 아이콘은 겹쳐 두고 크기 · 흐림으로 교차. 움직임 줄이기면 즉시. next-themes `disableTransitionOnChange` 는 뺐다(토글 움직임까지 끊겨서).

- **냠냠캔버스 링크**: `/demo`("체험해 보기")만. `/play` 는 실물 저울 없이 진행 안 되고 `/parent` 는 DB 은퇴(2026-11-15)로 로그인 불가.
  제출 영상 링크는 **넣지 않는다**(2026-12-07 사용자 — 학과가 언제 올릴지 모름). 카드 사진은 headless(소리 끔)로
  `/demo` 를 찍고 앱 버튼·%를 지운 그림(모달 닫기 버튼과 겹쳐서).
- **디테일 규칙 (2026-11-26, jakub 스킬 5개 = `.claude/skills/`, 메이플에서 복사, MIT, git 에는 안 올림)**: 점검 목록 아티팩트
  https://claude.ai/artifact/3voepQ82LTSWW2kGFfj2Eb (2026-11-26 삭제됨) 의 1~12 반영. 누르는 곳 40px↑(테마 h-10, 푸터·메뉴·이름 링크), 테마 전환은
  메이플식 전환(아래), 누름은 전부 `active:scale-[0.96]`(움직임 줄이기면 없음, globals.css), 카드 깊이는 `shadow-card*`(@theme)
  + 투명 테두리, 작업 화면은 outline 검정/흰색 10%, 본문 `text-pretty`·제목 `text-balance`, 둥근 따옴표·기간 en dash(–), 기술 배지 hover 없음,
  `scroll-padding-top`(헤더 73px), 모달 `overscroll-contain`, hover 로만 보이는 것은 `can-hover:` 변형(터치에선 항상 보임).
  13번(모달 포커스)도 같은 날 반영: ProjectModal 을 기본 `<dialog>` + `showModal()` 로(아래 ProjectModal).

## 2026-12-24 개편

- **구성**: 첫 문장 → 메이플(숫자 3개 + 기준일) → 문제 해결 4개 → 다른 프로젝트 3장 + Wishes 한 줄 → 일하는 방식 → 학력 · 수상 → 쓰는 기술. 구역 이름은 왼쪽 160px 칸, 본문 최대 1080px(`components/Section.tsx`).
  About · Experience 구역 · Navbar · Footer · 전화 버튼 · 상태 배지 · Orca 작업 사진 · 메이플 상세 글(기능 8줄)은 뺐다.
- **숫자의 기준**: 방문자 = Clarity "지난 14일"(2026-12-11 0시부터, 봇 제외 — 공개 시각 22시부터만 세면 1,026), 가입 회원 = 관리자 2 제외, 공개 뒤 개선 = 공개 업데이트 기록 v1.1.0 ~ v1.3.0 줄 수. 사이트 · README 를 같은 값 · 같은 기준일로.
  다시 세기: 가입 회원 = `cd C:/dev/maple-dashboard && node --env-file=.env.local C:/dev/_work/portfolio-check/count.mjs`(개수만 나옴), 방문자 = Clarity 대시보드(크롬) "지난 n일", 개선 = 공개 `mautils` 저장소 `CHANGELOG.md` 의 버전별 줄 수.
- **색**: 역할 이름 토큰(`--page` `--raised` `--ink` `--ink-soft` `--line` `--accent`, globals.css). 컴포넌트에 zinc · hex 를 쓰지 않는다. 글자 대비 라이트 5.04 · 다크 7.36 이상.
- **글꼴**: SUIT Variable 한 파일(`fonts/SUIT`, OFL). Paperlogy 9개(6.1MB) · Geist Mono 는 지움.
- **구역 메뉴**(`JumpMenu`): 1240px(`wide`) 이상 = 오른쪽 세로, 그 아래 = 맨 위 한 줄. 켜짐은 직접 계산 — `:target-current` 는 큰 화면에서 끝 구역이 위까지 못 올라가 옆 구역이 켜졌다.
  누른 구역은 사용자가 스크롤해 벗어날 때까지 켜 두고, 손으로 내릴 때는 기준선이 끝에서 화면 바닥까지 내려가 모든 구역이 한 번씩 켜진다. /pdf 에서 `/#…` 로 올 때 다시 스크롤하는 일(옛 ScrollToHash)도 여기.
  굵어지는 글자 폭은 `data-label` 로 미리 잡아 줄이 흔들리지 않는다. 멈추는 높이 = 구역이 멈추는 높이와 같은 `--section-top` 60px(32px · 60px · 세로 가운데를 비교해 고름 — 60 이면 누른 구역의 가로선과 메뉴 선이 맞음). 넓은 화면의 `mt-[300px]` = Hero 높이라 Hero 글자 크기를 바꾸면 같이 고친다.
- **문제 해결** = `<details>`, 첫 번째만 펼침. /pdf 와 인쇄에서는 전부 펼침(`.story::details-content`).
  여닫는 움직임 = 메이플 `Reveal` 과 같은 값을 CSS 로만(사용자 2026-12-24): 높이 `0fr ↔ 1fr` 열 때 0.3초 · 닫을 때 0.2초, 글은 12px + 흐림 4px(0.3 · 0.15초), `+` · `−` 는 `SwapIcon` 처럼 겹쳐서 교차.
  처음부터 열린 항목(`data-still`)은 누르기 전까지 움직이지 않는다. `*` 규칙은 `::details-content` 에 안 닿아 움직임 줄이기는 따로 끈다. 확인 = `_work/portfolio-check/v2/story.mjs` · `first.mjs`.
- **프로젝트 카드** = 제목 · 글은 그냥 글이고 "자세히 보기" 버튼의 `::after` 가 카드 전체를 덮는다. 모달과 /pdf 의 본문은 `ProjectDetails` 하나. 데이터는 props 로 넘긴다(클라이언트 파일이 `data/portfolio.ts` 전체를 import 하지 않게).
- **인쇄**: 다크에서 저장해도 밝게 — 토큰을 다시 정하고 `html { color-scheme: light !important }`(next-themes 가 인라인으로 넣은 dark 가 남으면 종이 여백이 까맣게 나옴). `body { zoom: 0.75 }` = 종이에서 약 9pt.
- **기술 목록**은 배지 없이 글씨로, 설명할 수 있는 것만(Vitest · Playwright 뺌). 2026-12-24 지인 의견으로 두 줄로 나눔: 기술(React ~ shadcn/ui) / 서비스 · 도구(Supabase · Vercel · GitHub Actions · Git). Claude Code · Codex 는 "일하는 방식"에 이미 있어 목록에서 뺌.
- **MonoGlyph 기술** = Claude Agent 가 아니라 **OpenAI API**(이미지 생성, 2026-12-24 사용자 확인). GitHub 링크는 핵심인 AI 코드(Python)라 문구를 "GitHub (ML 코드)"로(`githubLabel`, 사용자 "AI보단 ML"). 화면 코드는 `MonoGlyph_FrontEnd`(Next.js 15, 공개)에 따로 있고 링크하지 않음.
- **MonoGlyph 담당**(2026-12-24 사용자): 관리자 화면 = 처음부터 끝까지, 첫 화면 = 기본 틀까지(그 뒤는 팀원), 모델 비교 · 입력 글자 수 검토. 화면 저장소의 커밋은 대부분 팀원 이름이고 관리자 화면도 팀원 커밋으로 들어와 있다.
- **지난 프로젝트 글은 짧고 쉽게**(2026-12-24 사용자): 소개 한두 문장 · 맡은 일 서너 줄(`work`) · 배운 점 한 문장. "픽셀 퍼펙트" 같은 겉말을 쓰지 않는다. 옛 긴 글은 git `2d1a344`.
- **카드의 기술 한 줄** = `mainStack` 세 개(누르기 전에 보이게), 전체는 모달의 `techStack`.
- **주소 = `jeonjoohyun.vercel.app`**(2026-12-24 사용자, 무료): 이름만 넣는 게 짧고 기억에 남음. 옛 주소는 Vercel 에서 307 로 넘김(이미 낸 이력서 때문에 지우지 않음). `jeonjoohyun.com` 은 그날 비어 있었고 Cloudflare 1년 $11.17.
- **탭 아이콘 = JH 이어 쓴 글자**(시안 A, 2026-12-24 사용자): `app/icon.svg`(어두운 탭에서는 색이 뒤집힘) · `favicon.ico`(16 · 32 · 48) · `apple-icon.png`(180, 모서리는 iOS 가 깎음). 다시 만들기 = `node C:/dev/_work/portfolio-check/icon/export.mjs`.
- **네 곳 통일**(2026-12-24 사용자): 사이트 · 이력서 · 프로필 README · 냠냠 README 의 기술 목록과 숫자를 같게. 기술 = 두 줄 아홉 개, 테스트 개수와 도구 이름은 어디에도 적지 않음.
- **속도 문구는 싣지 않음**: "다음 과제는 첫 화면 속도" 항목을 뺌 — "2.7초를 더 줄이려"가 줄일 양으로 읽혔고, Clarity 값(75번째 백분위)이 기간마다 다름(2026-12-24 에 14일 2.7 · 7일 2.3 · 3일 3.5초).
- 무게(1440px 홈): 받는 양 2,488 → 849KB, 요소 275 → 225개, 높이 4,708 → 2,097px.
- **커서 꼬리 뺌**(2026-12-24 사용자 "마우스 따라다니는건 없애자", 지인 의견 "요즘 잘 안 써"): `CursorTrail` 과 스타일 삭제. 옛 결정 원문 = history 맨 아래. 이제 움직임은 예외 없이 CSS 만(여닫기 · 등장 · 전환).

## 2026-12-30 문구 검수

- **590 = 사람 수가 아니라 무료 서버가 감당할 수 있는 하루 방문 횟수**(비회원 기준). 실제 방문자(Clarity)와 헷갈리지 않게 "약 590회까지 감당할 수 있다"로 씀(사용자가 실제 방문으로 읽었음).
- **기술에 PostgreSQL 추가**(서비스 · 도구 줄, 모두 열 개): 메이플 · 냠냠캔버스에서 함수 · 마이그레이션을 직접 씀. 프로필 README 배지도 같이. "아홉 개"라고 적은 앞 결정을 대신함.
- **게임을 모르는 사람 기준으로 씀**: "숙제 · 강화 기댓값" 대신 "할 일 · 장비 강화에 드는 평균 비용"(프로필 README 도 같은 문장).
- 그대로 둔 것: "ML 코드"(사용자가 고름) · ESP32 표기.
- **숫자 갱신**(같은 날 사용자): 1,034 · 292 · 53 → 1,180 · 308 · 68, 기준 "2026.12.11 ~ 12.30". 방문자 = Clarity 지난 20일(12-11 0시부터, 봇 제외), 개선 = 공개 기록 v1.1.0 ~ v1.4.1 의 안쪽 줄 수, 회원 = 관리자 2 제외. Clarity 대시보드는 30일보다 오래된 날짜도 셈(같은 날 확인: 지난 30일 1,222 · 지난 50일 1,270명) → 공개일부터 센 합계는 "지난 n일"로 계속 볼 수 있음. 30일 제한은 녹화 재생 쪽.
