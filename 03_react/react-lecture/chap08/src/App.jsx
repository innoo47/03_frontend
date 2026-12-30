// 8장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
// 8-5 예제는 실습 API(http://localhost:8080)를 켜고 연다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S6Step1 from './section06/Step1.jsx';
import S6Step2 from './section06/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '8-1. useReducer',
    steps: [
      { title: '핸들러마다 새 state 만들기(이전 방식)', Component: S1Step1 },
      { title: 'reducer로 규칙 모으기', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '8-2. Context',
    steps: [
      { title: 'props로 내려보내기(이전 방식)', Component: S2Step1 },
      { title: 'Context로 나누어 쓰기', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '8-3. 커스텀 Hook',
    steps: [
      { title: '입력 칸마다 state 만들기(이전 방식)', Component: S3Step1 },
      { title: 'useInput으로 묶기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '8-4. Context와 useReducer',
    steps: [{ title: 'CartProvider와 useCart', Component: S4Step1 }],
  },
  {
    id: 'section05',
    title: '8-5. 요청 취소',
    steps: [
      { title: 'ignore로 응답 버리기(이전 방식)', Component: S5Step1 },
      { title: 'AbortController로 요청 취소하기', Component: S5Step2 },
    ],
  },
  {
    id: 'section06',
    title: '8-6. Zustand',
    steps: [
      { title: 'Context로 나누어 쓰기(이전 방식)', Component: S6Step1 },
      { title: 'Zustand 스토어로 나누어 쓰기', Component: S6Step2 },
    ],
  },
];

function App() {
  const params = new URLSearchParams(location.search);
  const section = sections.find((s) => s.id === params.get('s'));
  if (section) {
    // step이 없으면 마지막 단계(완성 코드)를 연다.
    const index = Number(params.get('step') || section.steps.length) - 1;
    const step = section.steps[index] ?? section.steps.at(-1);
    const { Component } = step;
    return (
      <>
        <a href="?">← 목차</a>
        <p>
          {section.title} › {section.steps.indexOf(step) + 1}단계 {step.title}
        </p>
        <Component />
      </>
    );
  }
  return (
    <>
      <h1>8장 useReducer·Context·커스텀 Hook</h1>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            {s.title}
            <ol>
              {s.steps.map((step, i) => (
                <li key={i}>
                  <a href={`?s=${s.id}&step=${i + 1}`}>{step.title}</a>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
