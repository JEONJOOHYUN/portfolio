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

- **개편 = 시안 4번 확정, 반영 전** → redesign-plan.md 만 읽고 1번부터(사이트 · README 3개 · 이력서를 한 번에).
- 미정(사용자): 메이플 보스 수익 · 총 수익을 카드 · README 에 넣을지(brain portfolio "미해결 질문").
- 남은 작은 것: `/pdf` 375px 메이플 카드 기술 줄 "GitHub⏎Actions" 갈림 · `/pdf` 320px 가로 넘침 6px(머리의 GitHub 주소가 flex 칸 최소 폭). 둘 다 예전부터.

- 2026-12-04 ~ 05: README 4개 jakub 점검 · 한글 결합 문자(`_work/readme-glue`) · 메이플 카드 "내 수익" 줄 · `glueAll` 줄바꿈. 푸시 `66a9ead` · `fb5daaa` · `0442331`.
- 2026-12-08: 사람인 이력서에 맞춰 풀스택으로(소개 3문단 424자 · 스킬 3묶음 · README · 프로필 배너) → `09fc076`.
- 2026-12-08(2): 메이플 카드 = 메이플 유틸리티 · mautils.com · 새 홈 사진(`Mautils_img.png`) → `5614374`, 프로필 `232418d`, 메이플 README `14ea21c`(`main` 까지, 262 커밋 · 571 테스트).
- 2026-12-08(3): handoff 정리 — 결정 상세 → `decisions.md`, 지난 기록 · TODO 원문 → `history.md`, 점검 스크립트 → `C:/dev/_work/portfolio-check/`.
