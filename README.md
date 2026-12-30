# 03_frontend

HTML / CSS부터 JavaScript, React까지 프론트엔드 학습용 강의 소스와 실습 모음

| 폴더 | 내용 |
|---|---|
| [`01_html-css`](01_html-css) | HTML 태그, CSS 선택자·레이아웃·플렉스·그리드 |
| [`7-responsive-motion`](7-responsive-motion) | CSS 반응형과 움직임 |
| [`02_javascript`](02_javascript) | JavaScript 문법, DOM·이벤트, 비동기와 fetch |
| [`03_react`](03_react) | React, React Router, TanStack Query, Tailwind CSS |

## 01_html-css

- `01_html-lecture-source/`, `02_css-lecture-source/` — 강의 소스
- `해보기/`, `보충연습/` — 단계별 실습
- `menu-site/` — 메뉴 사이트 미니 프로젝트

## 7-responsive-motion

- `concepts/` — 개념별 시작 코드와 완성 코드
- `practice/` — 반응형·움직임 실습
- `menu-site/` — 메뉴 사이트에 반응형과 움직임 적용

## 02_javascript

- `01_javascript-core-lecture-source/` — 변수, 함수, 스코프, 객체, 프로토타입, 배열
- `02_javascript-es6-lecture-source/` — 클래스, 화살표 함수, 구조 분해, 모듈, JSON
- `03_javascript-browser-lecture-source/` — DOM, 이벤트, 비동기, BOM과 저장소
- `js-practice/`, `dom-practice/`, `fetch-practice/`, `supplement-practice/` — 주제별 실습
- `menu-api/` — fetch 실습용 API 서버

## 03_react

- `react-lecture/` — 강의 소스

  | 폴더 | 주제 |
  |---|---|
  | `chap01` | React와 Vite |
  | `chap02` | JSX와 컴포넌트 |
  | `chap03` | props |
  | `chap04` | state와 이벤트 |
  | `chap05` | 목록·조건부 렌더링·폼 |
  | `chap06` | useEffect와 API 연동 |
  | `chap07` | useRef·useMemo·useCallback |
  | `chap08` | useReducer·Context·커스텀 Hook |
  | `chap09` | React Router |
  | `supplement01` | TanStack Query |
  | `tailwind01`, `tailwind02` | Tailwind 기초, 컴포넌트 스타일링과 반응형 |

- `react-practice/` — 장별 실습과 `해보기/`(고치기·미션), 코드를 붙여 넣어 보는 `연습장/`
- `menu-api/` — React 실습용 API 서버

### 실행 방법

Node.js 20.19 이상(20 버전대) 또는 22.12 이상이 필요합니다.

```bash
cd 03_react/react-lecture     # 실습은 03_react/react-practice
npm install                   # 처음 한 번만
npm run dev -- chap01         # 뒤에 열고 싶은 폴더 이름
```

터미널에 나온 주소(보통 `http://localhost:5173`)를 브라우저로 엽니다.

API를 쓰는 예제(주로 chap06 이후)는 터미널을 하나 더 열어 서버도 켜야 합니다.

```bash
cd 03_react/menu-api
node server.mjs               # http://localhost:8080
```
