// 5장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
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
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S4Step3 from './section04/Step3.jsx';
import S4Step4 from './section04/Step4.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S5Step3 from './section05/Step3.jsx';
import S5Step4 from './section05/Step4.jsx';
import S6Step1 from './section06/Step1.jsx';
import S6Step2 from './section06/Step2.jsx';
import S6Step3 from './section06/Step3.jsx';

const sections = [
  {
    id: 'section01',
    title: '5-1. 배열을 목록으로 그리기',
    steps: [
      { title: 'map으로 요소 배열 만들기', Component: S1Step1 },
      { title: '중괄호 안에서 바로 map', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '5-2. key',
    steps: [
      { title: 'key 없이 그리기', Component: S2Step1 },
      { title: '배열 인덱스를 key로', Component: S2Step2 },
      { title: '메뉴 코드를 key로', Component: S2Step3 },
    ],
  },
  {
    id: 'section03',
    title: '5-3. 조건부 렌더링',
    steps: [
      { title: '삼항 연산자', Component: S3Step1 },
      { title: '&& 연산자', Component: S3Step2 },
      { title: '0을 조심한다', Component: S3Step3 },
      { title: '조기 return', Component: S3Step4 },
    ],
  },
  {
    id: 'section04',
    title: '5-4. 제어 컴포넌트',
    steps: [
      { title: 'DOM에서 값 읽기(이전 방식)', Component: S4Step1 },
      { title: '입력 칸 하나', Component: S4Step2 },
      { title: '여러 칸을 객체 하나로', Component: S4Step3 },
      { title: '처음 값으로 되돌리기', Component: S4Step4 },
    ],
  },
  {
    id: 'section05',
    title: '5-5. 배열 state 추가·삭제·수정',
    steps: [
      { title: 'push로 고치기(이전 방식)', Component: S5Step1 },
      { title: '새 배열로 추가', Component: S5Step2 },
      { title: 'filter로 삭제', Component: S5Step3 },
      { title: 'map으로 수정', Component: S5Step4 },
    ],
  },
  {
    id: 'section06',
    title: '5-6. 폼 제출과 한글 Enter',
    steps: [
      { title: 'form과 onSubmit', Component: S6Step1 },
      { title: 'onKeyDown으로 Enter 받기', Component: S6Step2 },
      { title: '조합 중 Enter 건너뛰기', Component: S6Step3 },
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
      <h1>5장 목록·조건부 렌더링·폼</h1>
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
