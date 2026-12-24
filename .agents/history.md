# History — portfolio

handoff 에서 내린 원문(추가만 한다).

## 2026-11-26 정리 (Wishes 카드 삭제와 TODO 정리 때 내림)

- **Wishes 항목 (2026-10-16)**: 개인 비공개 프로젝트(축의금 방명록 태블릿 앱) — 실사용 완료(사용자 확인). 저장소·사이트가 비공개라
  `githubUrl`/`liveUrl` 없음. 이미지 `public/projects/Wishes_img.png` 는 **가짜 데이터 화면**(실데이터 금지 — 다시 찍으려면
  저장소 밖 작업 폴더의 방법을 따른다, 위치는 `C:\dev\handoff.md`). 아이콘은 Wishes 로고 SVG 를 PNG 로.
  카드 배치: 6개라 `Projects.tsx` 에서 앞의 두 카드(메이플·Wishes)를 2칸 대표 카드(`wide={i < 2}`)로.
  Wishes 는 행사 뒤에도 가족이 계속 쓰는 중(운영 사이트·실데이터 유지 — 사용자 결정 2026-10-16).

## (지난) TODO 원문 — 2026-10-16

- `hero.name` "전주현": 노션에 이름이 없어 GitHub ID 로 추정. 사용자가 이후 정정하지 않음 → 확인되면 TODO 주석 제거.
- `hero.tagline`, `about.summary`: Claude 가 쓴 초안. 본인 문장으로 다듬기를 권했다.
- `hero.location` "South Korea": 임시값.
- `about.gpa` "4.21 / 4.5": 사용자가 직접 입력함. TODO 주석만 남아 있어 지워도 된다.

## 2026-12-08 정리 (handoff 가 161줄 · 24KB 로 커져 내림)

### TODO 원문

- 2026-11-26 정리 끝: 이름 "전주현" 확인(GitHub 프로필 이름·git 사용자), tagline 새 문장(사용자 선택), location "South Korea" 유지, gpa 주석 제거.
- Next 는 2026-11-26 16.4.6 으로 올림(보안 안내 7건 해소, `npm audit` 0건).

### 세션 기록 원문 (2026-08-19 ~ 2026-12-08)

- 2026-08-19 초기 구축(Next.js + Tailwind + next-themes), Vercel 배포, 노션 프로젝트 내용 이전.
- 2026-08-20 Paperlogy 폰트, 한글 tofu 수정, 연락처 정리(LinkedIn 제거·전화 추가), 경력 타임라인에 프로젝트 로고.
- 2026-08-29 메이플 대시보드 항목·실제 스크린샷 추가.
- 2026-09-07 메이플 최신 작업 반영, README 자기소개로 교체, "나의 역할"을 면접에서 말하는 문장으로 개편,
  `/pdf` 인쇄판(다크모드, 홈 복귀 링크 수정, 버튼 위치).
- 2026-09-08 Typonic 기술스택을 저장소 기준 Next.js·TypeScript 로 정정.
- 2026-10-02 반응형 개편(gfactory.ai), Framer Motion 제거 → CSS 애니메이션(maple-mvp.com), 2칸 대표 카드,
  상태 배지, 인수인계 구조 도입.
- 2026-10-02 경력 타임라인 아이콘이 스크롤 등장 중 튀던 문제 수정(아이콘을 `<li>` 기준으로 배치).
- 2026-10-02 프로젝트 모달 아이콘이 늦게 뜨고 버벅이던 문제 수정(이미지 크기·eager·미리 받기, 블러 제거, 스크롤바 자리 고정).
- 2026-10-02 커서 링 추가(데스크톱 전용, 카드 위 "보기") → 같은 날 사용자 피드백("원이 너무 크다, 보기 문구 별로")으로
  지팩토리 느낌의 작은 점 꼬리(`CursorTrail`)로 교체. 색(흰 점 + difference)은 사용자가 마음에 들어함.
  처음엔 홈에만 있어 `/pdf` 에서 안 나와서 루트 레이아웃으로 옮김.
- 2026-10-16 자기소개를 사람인 문장으로 교체(문단 배열), AI 도구를 Claude Code·Codex·Orca 로, Cursor 제거,
  블러 처리한 작업 화면(Workspace) 추가, README 동기화. 같은 날 소개 축약, Wishes 프로젝트 추가(가짜 데이터 화면, 두 번째 대표 카드).
  커밋 `401feb4`(위 내용 전부), `833b345`(카드 상태 배지 `status`·버튼 문구 `liveLabel`), `3c1c406`(작업 화면 세션·탭 제목 블러) — 모두 push·배포 확인.
- 2026-10-16 About 소개 문단의 `max-w-2xl` 제거 → 섹션 폭(`max-w-5xl`)에 맞춤. 문단 오른쪽 끝이 아래 기술 스택 그리드와
  맞지 않아 어색했음(사용자 지적). `mx-auto`/가운데 정렬은 제목·그리드와 시작선이 어긋나서 쓰지 않음. 672px 미만은 변화 없음.
  같은 날 Hero 한 줄 소개(tagline)의 `max-w-xl` 도 제거 → 데스크톱에서 한 줄(약 719px, 제목 폭 약 730px 안). 모바일은 그대로 줄바꿈. 커밋 `7785546`(Codex 한도로 리뷰 없이, 사용자 승인) push·배포 확인.
- 2026-10-26 MonoGlyph 항목을 실제 담당 기준으로 고침(사용자 확인): 모델 리서치(MX-Font·DeepVecFont 비교, 입력 글자 수 검토, 최종 파이프라인은 MX-Font),
  ChatGPT식 초기 화면과 생성 폰트 관리자 페이지의 "틀"만 만들어 팀원에게 넘김. 화면 구현·비동기 상태·로딩 UI 문구는 사실과 달라 삭제.
  GitHub 링크(`JEONJOOHYUN/MonoGlyph`)는 팀원이 올린 AI 파이프라인(Python) 저장소 — 프론트 코드 아님, 링크는 그대로 둠. 문구만 바뀌어 Codex 리뷰 생략.
- 2026-11-26 최신화: 카드 4장(메이플 문구 최신화·사진 교체, 냠냠 새 카드, StudySwipe·Zombuilder·Wishes 카드 삭제 → 타임라인), C 배치,
  디테일 1~12, Hero 한 줄 새 문장. lint·build, 1440/375 라이트·다크·/pdf·모달 headless 확인, 링크 11개 확인. 화면·문구만이라 Codex 리뷰 생략.
- 2026-11-26(2): Workspace 사진 교체(내용 가림) + 모달, 메이플식 테마 전환, 메이플 새 아이콘, Next 16.4.6. Codex 리뷰 지적 1건(닫기 버튼 잘림) 반영.
- 2026-11-01 Next 16.3.1 → 16.4.3 + `npm audit fix`(Next.js 10월 보안 업데이트(2026-10-14: Server Actions DoS·이미지 SVG RCE·use cache RCE, 16.4.1 에서 수정) — `next/image` 를 써서 이미지 항목이 걸림). lint·build·`next start` 로 `/`·`/pdf`·`/_next/image` 확인, Codex 리뷰 지적 없음.
- 2026-12-04 README jakub 점검(4개 README, 19건 보고 → 사용자가 고른 6건): 이 README 를 저장소 소개형으로 다시 씀(사이트 → 만든 방식 → 작업 방식 → 실행 → 만든 사람, 자기소개 · 스택 · 프로젝트 표는 프로필로). 조사는 붙여 씀("API가"), 가운뎃점 " · ". 배지 색은 바꿨다가 사용자가 원래 색을 골라 되돌림(흰 글자 대비 2.0~3.6 : 1 그대로). **한글 단어 중간 줄바꿈 막기**: GitHub 은 한글을 아무 글자 사이에서나 끊어(NBSP 로도 못 막음, `<nobr>` · style 은 지워짐) 4개 README 의 한글 · 조사 경계에 U+2060 을 넣음(`C:/dev/_work/readme-glue/glue.mjs`, `--strip` 으로 뺌). GitHub 페이지에서 README 칸 폭 300~838px 를 4px 씩 재서 단어 중간 끊김 0 · 표 밀림은 프로필 표만 352px 이하(원래 336px 이하, 썸네일 칸 216px 때문). 미리보기 https://claude.ai/artifact/MaimDnyHSK7KhtwLRMLh8Q . 2026-12-05 푸시(`66a9ead`), 프로필 · 메이플 · 냠냠 README 도 같이 푸시. 프로필 썸네일 200 → 140px(휴대폰에서 표가 밀리던 것).
- 2026-12-05 메이플 카드에 "내 수익"(캡처 읽기) 기능 한 줄 추가(사용자). 상세 창 기능 목록 줄에 `text-pretty` — 375px 에서 마지막 줄에 "둠" 한 글자만 남던 것(PDF 판은 원래 pretty). 375 · 768 · 1024 · 1280 · 1440 에서 줄 수 · 넘침 확인, lint · build 통과. 커밋만, 푸시는 메이플 Codex 검토 뒤(사용자).
- 2026-12-05 줄바꿈: 크롬은 keep-all 에서도 "·" · "~" 앞뒤를 끊어 375px 에서 "삭제⏎·탈퇴", 320px 에서 "수십⏎~수백" 이 났음 → `data/glue.ts` `glueAll` 로 화면에 쓰는 데이터 전체에 U+2060(12글자 이하 묶음은 통째, 더 길면 점 뒤에서만 끊김, 띄운 " · " 는 앞에 NBSP). 원문 = `portfolioSource`(제목 · 설명 메타는 이것). 320 · 375 · 768 · 1024 · 1280 · 1440 에서 본문 · 상세 창 4개 · PDF 를 글자 위치로 재 문장부호로 시작하는 줄 · 단어 중간 끊김 0. 남은 것 = PDF 판 320px 가로 넘침 6px(머리의 GitHub 주소가 flex 칸 최소 폭, 원래 있던 것).
- 2026-12-08 사람인 이력서(2026-12-08)와 맞춤: role Full-Stack Developer · 새 한 줄 소개 · About 3문단(424자) · 스킬 3묶음, 저장소 README(첫 줄 · 작업 방식 5줄 · 만든 사람) · 프로필 README(배너 라이트 · 다크 다시 그림 · alt · 기술 배지 13개 + Orca). 확인 = `next start` 3000 에서 320 · 375 · 768 · 1024 · 1280 · 1440, 라이트 · 다크, `/` · `/pdf` 를 playwright-core 로 재고 캡처(넘침 0 · 한 글자 줄 0 · 바꾼 문구 안 이름 갈림 0). 남은 것: `/pdf` 375px 메이플 카드 기술 줄 "GitHub⏎Actions"(이번에 안 바꾼 줄). 문구만이라 Codex 리뷰 생략, lint · build 통과.
- 2026-12-08(2) 메이플 카드 주소 `maple-dashboard-eta.vercel.app` → `https://mautils.com/`(메이플이 연결한 브랜드 도메인, `www.mautils.com` 으로 넘어감) · 카드 사진을 mautils.com 홈(1600×1000 다크, 로그인 전, headless 로 Vercel 봇 확인 통과)으로. **사진 파일 이름을 `Mautils_img.png` 로 바꿈** — 같은 이름으로 덮으면 `/_next/image` 최적화 캐시(max-age 4시간)와 방문자 브라우저가 옛 그림을 계속 보여 줌(로컬에서 실제로 옛 그림이 나왔음). 프로필 README 링크 3곳 · 썸네일 `assets/maple.png` · 배너(겹친 화면) 도 새 사진으로(`banner.html` · `render.mjs` 경로도). 메이플 저장소 README 는 그 저장소에 다른 세션 작업이 열려 있어 손대지 않음. 이어서 사용자 "README 사진도 · 다 최신화하고 푸시" → 카드 · 타임라인 제목과 소개 문장의 이름을 **"메이플 유틸리티"**로(Workspace 사진 alt 는 그 사진 속 당시 화면이라 "메이플 대시보드" 그대로), 프로필 README 이름 · 배지 · alt, 메이플 저장소 README 주소 · 홈 사진 · 숫자(262 커밋 · 571 테스트, 2026-12-08 기준 — 테스트는 다른 세션의 커밋 안 된 변경을 빼려고 `origin/main` 을 worktree 로 꺼내 셈).

## 2026-12-24 개편 전 handoff 에서 옮김(원문)

### 정해진 결정 (한 줄씩 — 상세 · 이유는 [decisions.md](decisions.md))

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

### 할 일 · 미정

- **개편 = 시안 4번 확정, 반영 전** → redesign-plan.md 만 읽고 1번부터(사이트 · README 3개 · 이력서를 한 번에).
- 미정(사용자): 메이플 보스 수익 · 총 수익을 카드 · README 에 넣을지(brain portfolio "미해결 질문").
- 남은 작은 것: `/pdf` 375px 메이플 카드 기술 줄 "GitHub⏎Actions" 갈림 · `/pdf` 320px 가로 넘침 6px(머리의 GitHub 주소가 flex 칸 최소 폭). 둘 다 예전부터.

- 2026-12-04 ~ 05: README 4개 jakub 점검 · 한글 결합 문자(`_work/readme-glue`) · 메이플 카드 "내 수익" 줄 · `glueAll` 줄바꿈. 푸시 `66a9ead` · `fb5daaa` · `0442331`.
- 2026-12-08: 사람인 이력서에 맞춰 풀스택으로(소개 3문단 424자 · 스킬 3묶음 · README · 프로필 배너) → `09fc076`.
- 2026-12-08(2): 메이플 카드 = 메이플 유틸리티 · mautils.com · 새 홈 사진(`Mautils_img.png`) → `5614374`, 프로필 `232418d`, 메이플 README `14ea21c`(`main` 까지, 262 커밋 · 571 테스트).
- 2026-12-08(3): handoff 정리 — 결정 상세 → `decisions.md`, 지난 기록 · TODO 원문 → `history.md`, 점검 스크립트 → `C:/dev/_work/portfolio-check/`.

## 2026-12-24 개편으로 바뀐 옛 결정 (decisions 에서 옮김, 원문)

- **폰트**: Paperlogy 9굵기 self-host (`fonts/Paperlogy`, `next/font/local`, 변수 `--font-paperlogy`) + 한글 폴백 스택.
  예전 Geist 는 한글 글리프가 없어 배포 후 tofu(□)가 났다.
- **반응형 (2026-10-02, gfactory.ai 참고)**: 제목 `clamp()` 유동 크기, 모바일 원형 햄버거 + 48px 메뉴 항목,
  주요 버튼 h-12, 상세 모달은 모바일 바텀시트. 카드 배치는 아래 "프로젝트 4장 (2026-11-26)".
- **Navbar 섹션 링크는 `/#about` 형태의 일반 `<a>`**. next/link 는 다른 페이지(/pdf)에서 넘어올 때 해시로 스크롤하지 않는다.
  `/pdf` 링크만 `<Link>`.
- **ScrollToHash**: Next 가 하이드레이션 뒤 스크롤을 리셋해 `/#projects` 진입 위치를 잃는 문제 보정.
  `behavior: "instant"` — 전역 `scroll-behavior: smooth` 때문에 `"auto"` 를 주면 애니메이션이 돼 버린다.
- **/pdf**: 화면에서는 다크모드를 따르고, 인쇄할 때는 `.pdf-page` 규칙으로 항상 밝게. Navbar/Footer 는 `print:hidden`.
- **Hero 상태 배지**: `hero.status` ("새로운 기회를 찾고 있어요") + 초록 ping 점. 취업이 되면 문구를 바꾸거나 지운다.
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

## 2026-12-24 뺀 커서 꼬리 (decisions 에서 옮김, 원문)

- **커서 꼬리 (2026-10-02, gfactory.ai 커서 느낌)**: `components/CursorTrail.tsx`, 루트 레이아웃(`app/layout.tsx`)에 있어 홈·`/pdf` 모두 적용.
  시스템 커서는 그대로 두고, 10px 점 10개가 꼬리처럼 따라오며 뒤로 갈수록 작고 옅어진다. 멈추면 꼬리가 포인터로
  모였다가(약 0.65초) 페이드아웃, 창 밖으로 나가면 숨김. 흰 점 + `mix-blend-mode: difference` 라 라이트=검정,
  다크=흰색, 스크린샷 위=반전. 호버 상태 변화·문구는 없다(카드에 이미 호버 반응이 있어 사용자가 빼자고 함).
  위치는 React state 를 거치지 않고 rAF 루프가 각 점의 `transform` 에 직접 쓴다(점마다 앞 점을 lerp, 모이면 루프 정지).
  "애니메이션은 CSS 만" 규칙의 유일한 예외 — 포인터 좌표는 CSS 로 못 받는다. 라이브러리는 없다.
  `(hover: hover) and (pointer: fine)` 에서만, `prefers-reduced-motion` 이면 아예 동작 안 함, 인쇄 시 숨김.
  검증 팁: 가려진 Chrome 창은 rAF 가 초당 1번 수준 → `window.requestAnimationFrame` 을 큐로 바꿔 수동으로 프레임을 돌린 뒤
  스크린샷. 스크린샷 도구가 포인터를 창 밖으로 빼서 `pointerleave` 로 숨겨질 수 있다.
