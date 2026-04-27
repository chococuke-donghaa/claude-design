# Varify — 로컬 사용 가이드

Naver Pay 디자인 시스템 프로토타입을 로컬에서 편집·빌드하는 방법.

## 빠른 시작

```bash
# 1) 빠르게 한 번 보고 싶을 때 (서버 불필요)
npm run view

# 2) 소스 편집하면서 작업할 때 (브라우저 자동 오픈, 캐시 비활성)
npm run serve
# → http://localhost:8080/ui_kits/npay_mobile/

# 3) JSX/CSS 수정 후 share 번들 재생성
npm run build
```

## 주요 파일

```
varify/
├── colors_and_type.css            ← 디자인 토큰 (색·타입·간격) 편집 시작점
├── assets/                         ← SVG 아이콘 + 로고 + 5탭 SVG
│   └── tab/                        ← 5개 탭 active/inactive SVG
├── fonts/                          ← Pretendard Regular/Medium/Bold (.woff2)
├── ui_kits/npay_mobile/
│   ├── index.html                  ← 편집 모드 진입점 (서버 필요)
│   ├── app.jsx                     ← 라우팅 / 탭 / 전역 상태
│   ├── components.jsx              ← 공통 컴포넌트 (Button/Input/Header 등)
│   ├── screens.jsx                 ← Pay/Point/Stock/Asset/Estate + 송금 흐름
│   ├── insurance.jsx               ← 보험비교 화면 (Hub/Wizard/Mag 3 베리에이션)
│   └── spendreport.jsx             ← 소비리포트 (Snap/Story/AI 3 베리에이션)
├── preview/                        ← 디자인시스템 단독 미리보기 카드 20장
├── share/                          ← 빌드 산출물 (자동 생성)
│   └── Naver Pay - Mobile Prototype.html  ← 단일 파일, 더블클릭으로 실행
└── build-share.js                  ← share 번들 생성 스크립트 (Pure Node)
```

## 워크플로 팁

- **CSS 토큰 변경**: `colors_and_type.css` 수정 후 브라우저 새로고침 (`npm run serve` 모드)
- **컴포넌트 추가**: `components.jsx` 에 함수 추가 → 마지막 줄 `Object.assign(window, {...})` 에 등록
- **신규 화면 추가**: `screens.jsx` 에 컴포넌트 작성 → `app.jsx` 의 라우팅에 추가
- **자산 갱신**: SVG 를 `assets/` 에 떨어뜨리고 JSX 에서 `../../assets/파일명.svg` 로 참조. `share` 번들에 포함하려면 `build-share.js` 의 `resourceMap` 에도 추가
- **번들 재생성**: 매번 빌드해도 좋지만 굳이 자동화하려면 `chokidar-cli` 같은 와처 도입 (현재는 의도적으로 안 깔아둠)

## 의존성

런타임 의존성 0. `npm install` 은 사실상 no-op.

- React/ReactDOM/Babel 은 `unpkg.com` 에서 CDN 으로 로딩 (첫 로드만 인터넷 필요, 이후 브라우저 캐시)
- `npm run serve` 는 `npx --yes http-server` 로 첫 실행 시만 npm 캐시에 받음
- `npm run build` 는 순수 Node `fs` API 만 사용

## 디자인 시스템 단독 카드 미리보기

`preview/` 폴더의 HTML 파일들은 서버 없이 직접 열어도 동작:

```bash
open preview/colors-rainbow.html
open preview/components-button-fill.html
# ... 등 20개
```

각 카드는 `colors_and_type.css` 와 `assets/` 의 토큰·자산을 참조하므로 폴더 구조를 옮기지 마세요.
