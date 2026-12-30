// 3장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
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
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '3-1. props로 값 넘기기',
    steps: [
      { title: '값을 컴포넌트 안에 적기(이전 방식)', Component: S1Step1 },
      { title: 'props로 값 넘기기', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '3-2. 구조 분해와 기본값',
    steps: [
      { title: '구조 분해', Component: S2Step1 },
      { title: '기본값', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '3-3. children',
    steps: [
      { title: '문자열 props로 내용 넘기기(이전 방식)', Component: S3Step1 },
      { title: 'children으로 내용 넘기기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '3-4. 객체 props와 펼치기',
    steps: [
      { title: '객체를 통째로 넘기기', Component: S4Step1 },
      { title: '속성을 하나씩 넘기기', Component: S4Step2 },
      { title: '펼쳐서 넘기기', Component: S4Step3 },
    ],
  },
  {
    id: 'section05',
    title: '3-5. 함수 props',
    steps: [
      { title: '자식이 혼자 처리하기(이전 방식)', Component: S5Step1 },
      { title: '부모 함수를 props로 넘기기', Component: S5Step2 },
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
      <h1>3장 props</h1>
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
