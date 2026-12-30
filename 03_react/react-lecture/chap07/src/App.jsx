// 7장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S4Step3 from './section04/Step3.jsx';

const sections = [
  {
    id: 'section01',
    title: '7-1. useRef로 DOM 요소 다루기',
    steps: [
      { title: '선택자로 요소 찾기(이전 방식)', Component: S1Step1 },
      { title: 'useRef로 요소 받기', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '7-2. 다시 그리지 않는 값 보관하기',
    steps: [
      { title: 'state·일반 변수·ref 비교', Component: S2Step1 },
      { title: '타이머 id를 ref에 보관하기', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '7-3. 계산 결과 기억하기: useMemo',
    steps: [
      { title: '그릴 때마다 계산하기(이전 방식)', Component: S3Step1 },
      { title: 'useMemo로 결과 기억하기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '7-4. 함수 기억하기: memo와 useCallback',
    steps: [
      { title: '부모를 그리면 자식도 그리기(이전 방식)', Component: S4Step1 },
      { title: 'memo로 감싸기', Component: S4Step2 },
      { title: 'useCallback으로 함수 기억하기', Component: S4Step3 },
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
      <h1>7장 useRef·useMemo·useCallback</h1>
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
