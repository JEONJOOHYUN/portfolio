# Handoff — portfolio

마지막 갱신: 2026-12-30 (문구 전체 검수 · 기술에 PostgreSQL)

## Current Goal

배포가 끝난 개인 포트폴리오. 운영 = `main` 푸시 → Vercel → https://jeonjoohyun.vercel.app
마지막 큰 변경(2026-12-24): 메이플을 앞세운 한 장 구성으로 새로 짬(결정 · 이유 = [decisions.md](decisions.md) 맨 아래 "2026-12-24 개편").

## 구조

- Next.js 16 App Router + React 19 + TypeScript + Tailwind v4. `src/` 없이 루트에 `app/ components/ data/ styles/ fonts/ public/`.
- **콘텐츠는 전부 `data/portfolio.ts`**. 화면은 `portfolioData`(= `data/glue.ts` `glueAll` 로 "·" "~" 주변 줄바꿈을 막은 것), 제목 · 설명 메타는 원문 `portfolioSource`.
- `/` = SiteHeader · JumpMenu · Hero · Maple · Stories · Projects(카드 → ProjectModal) · Background(일하는 방식 · 학력 · 기술).
  `/pdf` = 같은 컴포넌트를 모두 펼치고(`openAll`) 주소를 글로 적음(`showUrls`), 카드 대신 `ProjectDetails`.
- 이미지: `public/projects/<Name>_img.png` + `_icon.png`(모달 머리), 메이플 홈 `Mautils_home_<날짜>.webp`, 프로필 `public/IdPhoto.jpg`.
- 이 저장소 README · 프로필 README(원본 `C:/dev/_work/github-profile/`, 배너 `banner.html` → `node render.mjs`) · 메이플 소개 README(`C:/dev/_work/maple/mautils-public/`)는
  사이트 문구 · 숫자와 함께 고친다(자동 최신화는 안 함).

## 정해진 결정 (한 줄씩 — 상세는 [decisions.md](decisions.md))

- **색 = 역할 토큰**(`page` · `raised` · `ink` · `ink-soft` · `line` · `accent`), 글꼴 = SUIT Variable, 다크 = next-themes `class`, 한글 줄바꿈 = `keep-all` + `glueAll` + 데이터의 `\u00a0`.
- **애니메이션은 순수 CSS**(`animate-rise` · `data-reveal` + RevealObserver). `data-reveal` 은 transition · transform · opacity 유틸리티 없는 래퍼에만.
- **구역 메뉴**는 켜짐을 직접 계산하고 누른 구역을 우선. 링크는 일반 `<a href="/#…">`. Hero 글자 크기를 바꾸면 메뉴의 `mt-[300px]` 도.
- **문제 해결 여닫기** = `<details>` + CSS 만(메이플 `Reveal` · `SwapIcon` 값, globals.css `.story`).
- **모달** = 기본 `<dialog>` + `showModal()`. 이미지는 카드 hover/focus 때 `preloadProjectImages()`.
- **메이플 링크** = https://mautils.com · 코드 없는 소개 저장소 `mautils`. 냠냠 = `/demo` 만. 팀 프로젝트는 시연 영상 + GitHub. MonoGlyph 는 실제 담당만.
- **기술 목록**에 Vitest · Playwright 를 넣지 않음. 테스트 개수는 성과로 쓰지 않음.
- 숫자(방문자 1,180 · 가입 회원 308 · 공개 뒤 개선 68)는 2026.12.11 ~ 12.30 기준으로 고정(2026-12-30 다시 셈, 방법 = decisions "숫자의 기준"). 바꿀 때는 기준일까지 세 곳 모두.
- shadcn/ui 미도입.

## 할 일

- 없음(메이플에 큰 변화가 있을 때 숫자 · 사진 갱신).

## Known Issues / 함정

- **같은 이름으로 이미지를 바꾸면 옛 사진이 나온다**(`/_next/image` · 브라우저 · `.next/cache/images`) → **새 파일 이름으로**.
- 미리보기 창이 숨었거나 탭이 뒤에 있으면 rAF · IntersectionObserver · transition · 스크린샷이 멈춘다 → `tabs_context` 로 창 상태부터.
- 오래 디버깅한 미리보기 탭은 HMR 상태가 꼬여 없는 변수 에러가 날 수 있다 → 새 탭으로.
- Vercel 해시 배포 주소(`portfolio-xxxx-joohyun.vercel.app`)는 로그인 필요. 공개 주소는 `jeonjoohyun.vercel.app`(옛 `portfolio-eight-omega-91` 은 307 로 넘어감).
- **Tailwind v4 의 `translate-*` · `scale-*` 는 `translate` · `scale` 속성** → `transition-[translate,scale,…]`.
- `next dev` · `next build` 가 보안 안내로 한 번씩 멈춘다(exit 1) → 다시 돌리면 진행. `AGENTS.md` 는 next dev 가 다시 씀(그대로 커밋).
- `data/portfolio.ts` 의 NBSP 는 항상 `\u00a0` 로 적는다. Bash `node -e` 안의 백틱은 셸이 실행하니 긴 치환은 스크립트 파일로.
- README 한글에는 결합 문자(U+2060)가 있다 → 고치기 전 `node C:/dev/_work/readme-glue/glue.mjs --strip README.md`, 고친 뒤 다시 넣기. 프로필 README 는 "·" 앞이 NBSP.
- `mautils.com` 은 `curl` 이 봇 확인(429)에 막힘 → playwright(UA 지정)나 Chrome.
- 헤드리스 크롬의 데스크톱 모드는 스크롤바 자리 15px 이 빠진다 → 휴대폰 폭은 `isMobile` 로 잰다.

## 검증

1. `npm run lint` + `npm run build`
2. `npx next start -p 3000` 뒤 `C:/dev/_work/portfolio-check/` 에서(각 10 ~ 20초):
   - `node v2/check.mjs` — 여덟 폭(320 ~ 1440) × 라이트 · 다크 × `/` · `/pdf`: 넘침 · 어색한 줄바꿈 · 대비 · 콘솔 오류 · 캡처(`v2/shots/`)
   - `node v2/act.mjs` — 구역 메뉴 · 여닫기 · 모달 포커스 · 테마 · 인쇄 PDF
   - `node v2/story.mjs` · `node v2/first.mjs` — 문제 해결 여닫기 움직임(프레임마다)
   - `node v2/weight.mjs` — 받는 양 · 요소 수
   - 모두 뒤에 주소를 붙이면 운영을 본다. 캡처는 눈으로도 본다. README 화면은 `node v2/gh.mjs`.
   - 숫자 다시 세기 = decisions "숫자의 기준", 메이플 홈 사진 = `maple-now.mjs <나갈 파일>`. 옛 스크립트는 `old/`.
3. 로직이 바뀌면 Codex 리뷰 → 커밋 → 푸시(= Vercel 배포) → 공개 주소에서 확인.

## 세션 기록 (최근만 — 전체 원문은 [history.md](history.md))

- 2026-12-16: 메이플 카드에 경험치 계산기 줄 · 홈 사진을 새 이름으로.
- 2026-12-23 ~ 24: 개편 시안 여섯 개 → 4번 확정.
- 2026-12-24: 개편 반영(사이트 `fb26459` · README 3개), 여닫기 움직임 `11b6a01`, 커서 꼬리 뺌, 지인 의견 반영(카드 기술 줄 · 기술 두 줄 · 속도 항목 뺌), 지난 프로젝트 글을 쉽게, 탭 아이콘 JH, 주소를 `jeonjoohyun.vercel.app` 으로. Vitest · Playwright 를 빼면서 냠냠 상세의 "단위 테스트 156개 · e2e 30개"도 뺌.
- 2026-12-30: 전공심화 학점 4.11 → 4.16(2학기 성적 반영, 전체 28학점 평균).
- 2026-12-30: 문구 전체를 Codex 로 검수해 모호한 곳을 고침(메이플 설명 · 590회 · 저울 오차 · 일하는 방식), 기술에 PostgreSQL 추가. 결정 = decisions 맨 아래.
