// Tailwind 2장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S1Step3 from './section01/Step3.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '2-1. 반응형 접두사',
    steps: [
      { title: '미디어 쿼리(이전 방식)', Component: S1Step1 },
      { title: '반응형 접두사로 열 수 바꾸기', Component: S1Step2 },
      { title: '지금 구간 글자로 보이기', Component: S1Step3 },
    ],
  },
  {
    id: 'section02',
    title: '2-2. 조건에 따라 클래스 바꾸기',
    steps: [
      { title: '템플릿 리터럴', Component: S2Step1 },
      { title: '배열과 join', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '2-3. 반복되는 클래스를 컴포넌트로 묶기',
    steps: [
      { title: '클래스 문자열 복사하기(이전 방식)', Component: S3Step1 },
      { title: 'Badge 컴포넌트로 묶기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '2-4. 테마에 색 더하기',
    steps: [
      { title: '대괄호로 색 적기(이전 방식)', Component: S4Step1 },
      { title: '@theme에 색 더하기', Component: S4Step2 },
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
      <div className="p-6">
        <a href="?" className="text-blue-600 underline">
          ← 목차
        </a>
        <p className="mt-2 text-sm text-gray-600">
          {section.title} › {section.steps.indexOf(step) + 1}단계 {step.title}
        </p>
        <Component />
      </div>
    );
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">2장 컴포넌트 스타일링과 반응형</h1>
      <ul className="mt-4 list-disc pl-6">
        {sections.map((s) => (
          <li key={s.id}>
            {s.title}
            <ol className="list-decimal pl-6">
              {s.steps.map((step, i) => (
                <li key={i}>
                  <a href={`?s=${s.id}&step=${i + 1}`} className="text-blue-600 underline">
                    {step.title}
                  </a>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
