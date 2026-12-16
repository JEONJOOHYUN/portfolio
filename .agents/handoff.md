# Handoff — portfolio

마지막 갱신: 2026-12-16 (메이플 카드 v1.1: 경험치 계산기 줄 · 새 홈 사진)

## Current Goal

배포가 끝난 개인 포트폴리오(취업 지원용). **지금 당장 해야 할 일은 없다.** 운영 = `main` 푸시 → Vercel → https://portfolio-eight-omega-91.vercel.app
마지막 큰 변경(2026-12-08): 사람인 이력서에 맞춰 풀스택으로, 메이플 카드를 메이플 유틸리티 · mautils.com 으로(아래 세션 기록).

## 구조

- Next.js 16 App Router + React 19 + TypeScript + Tailwind v4. `src/` 없이 루트에 `app/ components/ data/ styles/ fonts/ public/`.
- **콘텐츠는 전부 `data/portfolio.ts`** (hero / about / projects / timeline). 컴포넌트에 문구를 직접 쓰지 않는다.
  화면은 `portfolioData`(= `data/glue.ts` `glueAll` 로 "·" "~" 주변 줄바꿈을 막은 것), 제목 · 설명 메타는 원문 `portfolioSource`.
- 라우트: `/` 원페이지(Hero → About → Projects → Experience), `/pdf` 클릭 없이 다 펼친 인쇄 · PDF판(같은 데이터).
- 이미지: `public/projects/<Name>_img.(png|gif)` + `<Name>_icon.(png|jpg)`, 프로필 `public/IdPhoto.jpg`, 작업 화면 `public/workspace/orca-workspace.webp`.
  메이플 카드 사진만 `Mautils_home.png`(아래 함정 "같은 이름으로 이미지 바꾸기").
- 이 저장소 README · 프로필 README(github.com/JEONJOOHYUN, 원본 `C:/dev/_work/github-profile/`, 배너 원본 `banner.html` 은 git 밖) · 메이플 · 냠냠 README 는
  사이트 문구와 함께 고친다(자동 최신화는 안 함).

## 정해진 결정 (한 줄씩 — 상세 · 이유는 [decisions.md](decisions.md))

- **글꼴** Paperlogy 9굵기 self-host · **다크모드** next-themes `class` + Tailwind `@custom-variant dark` · **한글 줄바꿈** body `keep-all` + `glueAll`.
- **애니메이션은 순수 CSS**(Framer Motion 다시 넣지 않음). 스크롤 등장 = `data-reveal`(transition · transform · opacity 유틸리티 없는 래퍼에만) +
  `RevealObserver`. 예외 = 커서 꼬리(`CursorTrail`, rAF, 포인터 좌표 때문).
- **모달** = 기본 `<dialog>` + `showModal()`(ProjectModal · WorkspaceFigure). 모달 이미지는 카드 hover/focus 때 `preloadProjectImages()` 로 미리 받음.
- **Navbar 섹션 링크는 일반 `<a href="/#…">`**(next/link 는 `/pdf` 에서 돌아올 때 스크롤이 깨짐), `/pdf` 만 `<Link>`. `ScrollToHash` 는 `behavior: "instant"`.
- **테마 전환** = 메이플과 같은 방식(`components/theme-transition.ts`). **누름** = `active:scale-[0.96]`, 누르는 곳 40px↑. shadcn/ui 미도입.
- **직무 표기**(2026-12-08): "Full-Stack Developer" / "풀스택 개발자", 한 줄 소개는 "AI" 대신 Claude Code · Codex 이름으로. About = 이력서 간략 소개를
  화면용으로 줄인 3문단(424자, 사실 더하지 않음). 스킬 = 지금 쓰는 13개 + Orca, **3묶음**(About 2열에서 Workspace 와 2×2). 여러 단어 이름은 데이터에 `\u00a0`.
- **프로젝트 카드 4장**: 메이플 유틸리티 → 냠냠캔버스 → MonoGlyph → Typonic, 배치 "대표 1 + 3열". StudySwipe · Zombuilder · Wishes 는 타임라인만,
  CampusBrain 은 넣지 않음. 팀 프로젝트는 재배포 없이 시연 영상 + GitHub. 상태 배지 `project.status`, 버튼 문구 `project.liveLabel`.
- **메이플 카드**(2026-12-08): 이름 "메이플 유틸리티", 링크 `https://mautils.com/`, 사진 = mautils.com 홈(1600×1000 다크 · 로그인 전). **GitHub 버튼 = 코드 없는 소개 저장소 `github.com/JEONJOOHYUN/mautils`(2026-12-10 — 메이플 저장소를 비공개로 바꿔 옛 링크가 404 가 됨. 소개 README + 업데이트 기록만 있음).**
  Workspace 사진 alt 의 "메이플 대시보드"는 그 사진 속 당시 화면이라 그대로.
- **MonoGlyph** = 실제 담당(모델 리서치, 초기 화면 · 관리자 틀)만. **냠냠** 링크 = `/demo` 만, 제출 영상 링크는 넣지 않음(2026-12-07).
- **Workspace 사진**은 민감한 것만 가림(경로 줄 · 상태줄 · 프로젝트/세션 목록 · 사용량 줄). 바꿀 때도 같은 기준.
- **Hero 상태 배지** "새로운 기회를 찾고 있어요" — 취업이 되면 바꾸거나 지운다.

## 할 일 · 미정

- 할 일 없음.
- 미정(사용자): 메이플 보스 수익 · 총 수익을 카드 · README 에 넣을지(brain portfolio "미해결 질문").
- 남은 작은 것: `/pdf` 375px 메이플 카드 기술 줄 "GitHub⏎Actions" 갈림 · `/pdf` 320px 가로 넘침 6px(머리의 GitHub 주소가 flex 칸 최소 폭). 둘 다 예전부터.

## Known Issues / 함정

- **같은 이름으로 이미지를 바꾸면 옛 사진이 나온다**: `/_next/image` 최적화 캐시(max-age 4시간) · 방문자 브라우저 · 로컬 `.next/cache/images`
  (개발 서버는 `.next/dev/cache/images`)가 옛 그림을 준다 → **새 파일 이름으로** 바꾼다(2026-12-08 메이플 사진에서 실제로 겪음).
- 미리보기 창이 숨었거나 탭이 뒤에 있으면 rAF · IntersectionObserver · transition · 스크린샷이 멈춘다 → `tabs_context` 로 창 상태부터.
  창 없이 확인하려면 `data-revealed` 속성과 `el.getAnimations().forEach(a => a.finish())` 뒤 opacity 를 본다.
- 오래 디버깅한 미리보기 탭은 HMR 상태가 꼬여 없는 변수 에러가 날 수 있다 → 새 탭으로.
- Vercel 해시 배포 주소(`portfolio-xxxx-joohyun.vercel.app`)는 로그인 필요. 공개 주소는 eight-omega.
- 개발 콘솔의 `next/image` IdPhoto 경고("width or height modified")는 동작과 무관.
- **Tailwind v4 의 `translate-*` · `scale-*` 는 `transform` 이 아니라 `translate` · `scale` 속성** → `transition-[translate,scale,…]` 로 적는다.
- `next dev` · `next build` 가 보안 안내로 한 번씩 번갈아 멈춘다(exit 1) → 다시 돌리면 진행. `AGENTS.md` 는 next dev 가 다시 씀(그대로 커밋).
- `data/portfolio.ts` 에 NBSP 를 글자 그대로 넣으면 안 보인다 → 항상 `\u00a0` 로 적는다. Bash `node -e` 안의 백틱은 셸이 실행하니 긴 치환은 스크립트 파일로.
- README 한글에는 결합 문자(U+2060)가 있다 → 고치기 전 `node C:/dev/_work/readme-glue/glue.mjs --strip README.md`, 고친 뒤 다시 넣기.
- 메이플 저장소는 다른 세션이 자주 작업 중 → README 만 고칠 때는 `git commit --only README.md …` 로, 남의 스테이지 · 작업 트리는 건드리지 않는다.
- `mautils.com` · 메이플 운영 주소는 `curl` 이 Vercel 봇 확인(429)에 막힘 → playwright(UA 지정)나 Chrome 으로 본다.

## 검증

1. `npm run lint` + `npm run build`
2. `npx next start -p 3000` 에서 375 · 768 · 1024 · 1280 · 1440(+320), 라이트 · 다크, `/` · `/pdf`:
   - 스크립트 = `C:/dev/_work/portfolio-check/`(처음이면 그 폴더에서 `npm i`; 이미 깔린 Chromium `~/AppData/Local/ms-playwright/chromium-1248` 을 씀).
     `check.mjs`(넘침 · 한 글자 줄 · 캡처) · `names.mjs`(여러 단어 이름 갈림) · `card.mjs`(카드 · 모달 링크 · 사진) · `hero.mjs` · `banner.mjs`(프로필 배너) ·
     `maple.mjs`(mautils.com 홈 1600×1000 캡처). 캡처는 그 폴더 `shots/`.
   - 손으로: 모바일 메뉴, 카드 → 모달(Esc · 배경 · X), `/pdf` 이동 후 홈 복귀.
3. 문구 · 이미지만이면 Codex 리뷰 생략(lint · build 는 함). 커밋 → 푸시(= Vercel 배포, 사용자 확인 뒤) → 공개 주소에서 확인.

## 세션 기록 (최근만 — 전체 원문은 [history.md](history.md))

- 2026-12-04 ~ 05: README 4개 jakub 점검 · 한글 결합 문자(`_work/readme-glue`) · 메이플 카드 "내 수익" 줄 · `glueAll` 줄바꿈. 푸시 `66a9ead` · `fb5daaa` · `0442331`.
- 2026-12-08: 사람인 이력서에 맞춰 풀스택으로(소개 3문단 424자 · 스킬 3묶음 · README · 프로필 배너) → `09fc076`.
- 2026-12-08(2): 메이플 카드 = 메이플 유틸리티 · mautils.com · 새 홈 사진(`Mautils_img.png`) → `5614374`, 프로필 `232418d`, 메이플 README `14ea21c`(`main` 까지, 262 커밋 · 571 테스트).
- 2026-12-08(3): handoff 정리 — 결정 상세 → `decisions.md`, 지난 기록 · TODO 원문 → `history.md`, 점검 스크립트 → `C:/dev/_work/portfolio-check/`.
- 2026-12-16: 메이플 카드에 경험치 계산기 줄 · 홈 사진을 새 이름 `Mautils_home.png` 로(옛 `Mautils_img.png` 지움). lint · build · 다섯 폭 × 라이트 · 다크 · `/pdf` 확인. 점검 도구 폴더에 `npm i` 다시 함.
