// 2장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S2Step3 from './section02/Step3.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S3Step3 from './section03/Step3.jsx';
import S3Step4 from './section03/Step4.jsx';
import S3Step5 from './section03/Step5.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '2-1. JSX가 필요한 이유',
    steps: [
      { title: 'createElement로 만들기(이전 방식)', Component: S1Step1 },
      { title: 'JSX로 만들기', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '2-2. 중괄호 표현식과 속성',
    steps: [
      { title: '중괄호 표현식', Component: S2Step1 },
      { title: '속성', Component: S2Step2 },
      { title: '인라인 스타일', Component: S2Step3 },
    ],
  },
  {
    id: 'section03',
    title: '2-3. JSX 문법 규칙',
    steps: [
      { title: '최상위 요소는 하나', Component: S3Step1 },
      { title: '모든 태그는 닫는다', Component: S3Step2 },
      { title: '속성 이름은 camelCase', Component: S3Step3 },
      { title: '중괄호에는 식만', Component: S3Step4 },
      { title: '주석', Component: S3Step5 },
    ],
  },
  {
    id: 'section04',
    title: '2-4. 컴포넌트',
    steps: [
      { title: '같은 HTML을 복사하기(이전 방식)', Component: S4Step1 },
      { title: '컴포넌트로 나누기', Component: S4Step2 },
    ],
  },
  {
    id: 'section05',
    title: '2-5. 컴포넌트를 파일로 나누기',
    steps: [
      { title: '한 파일에 모두 적기(이전 방식)', Component: S5Step1 },
      { title: '파일로 나누고 import하기', Component: S5Step2 },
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
      <h1>2장 JSX와 컴포넌트</h1>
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
