// 4장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S1Step3 from './section01/Step3.jsx';
import S1Step4 from './section01/Step4.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S5Step3 from './section05/Step3.jsx';

const sections = [
  {
    id: 'section01',
    title: '4-1. 이벤트 처리',
    steps: [
      { title: '요소를 찾아 핸들러 등록하기(이전 방식)', Component: S1Step1 },
      { title: 'onClick으로 클릭 처리', Component: S1Step2 },
      { title: '이벤트 객체 쓰기', Component: S1Step3 },
      { title: '인수를 넘기는 핸들러', Component: S1Step4 },
    ],
  },
  {
    id: 'section02',
    title: '4-2. state',
    steps: [
      { title: '일반 변수로 값 바꾸기(이전 방식)', Component: S2Step1 },
      { title: 'useState로 state 만들기', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '4-3. state는 스냅숏',
    steps: [
      { title: '값으로 세 번 더하기', Component: S3Step1 },
      { title: '업데이트 함수로 세 번 더하기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '4-4. state 끌어올리기',
    steps: [
      { title: 'state를 각자 가지기', Component: S4Step1 },
      { title: '공통 부모로 끌어올리기', Component: S4Step2 },
    ],
  },
  {
    id: 'section05',
    title: '4-5. 객체 state 바꾸기',
    steps: [
      { title: '객체를 직접 고치기(이전 방식)', Component: S5Step1 },
      { title: '새 객체로 바꾸기', Component: S5Step2 },
      { title: '입력 칸으로 이름 바꾸기', Component: S5Step3 },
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
      <h1>4장 state와 이벤트</h1>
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
