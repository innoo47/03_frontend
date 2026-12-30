// Tailwind 1장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S1Step3 from './section01/Step3.jsx';
import S1Step4 from './section01/Step4.jsx';
import S2Step1 from './section02/Step1.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S3Step3 from './section03/Step3.jsx';
import S3Step4 from './section03/Step4.jsx';
import S3Step5 from './section03/Step5.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S5Step3 from './section05/Step3.jsx';

const sections = [
  {
    id: 'section01',
    title: '1-1. 스타일을 입히는 방법',
    steps: [
      { title: '인라인 style 객체(이전 방식 1)', Component: S1Step1 },
      { title: 'CSS 파일(이전 방식 2)', Component: S1Step2 },
      { title: 'CSS Modules(이전 방식 3)', Component: S1Step3 },
      { title: 'Tailwind', Component: S1Step4 },
    ],
  },
  {
    id: 'section02',
    title: '1-2. Tailwind 설치하기',
    steps: [{ title: '설치 확인', Component: S2Step1 }],
  },
  {
    id: 'section03',
    title: '1-3. 간격·글자·색·테두리',
    steps: [
      { title: '간격', Component: S3Step1 },
      { title: '글자', Component: S3Step2 },
      { title: '색', Component: S3Step3 },
      { title: '테두리·둥글기·그림자', Component: S3Step4 },
      { title: '조합한 메뉴 카드', Component: S3Step5 },
    ],
  },
  {
    id: 'section04',
    title: '1-4. Flexbox와 Grid',
    steps: [
      { title: 'Flexbox', Component: S4Step1 },
      { title: 'Grid', Component: S4Step2 },
    ],
  },
  {
    id: 'section05',
    title: '1-5. 상태에 따라 바뀌는 스타일',
    steps: [
      { title: 'hover:', Component: S5Step1 },
      { title: 'focus:', Component: S5Step2 },
      { title: 'disabled:', Component: S5Step3 },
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
      <h1 className="text-2xl font-bold">1장 Tailwind 기초</h1>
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
