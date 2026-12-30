// 1장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
import S1Step1 from './section01/HelloReact.jsx';

const sections = [
  {
    id: 'section01',
    title: '1-7. 프로젝트 폴더 구조',
    steps: [
      { title: '첫 컴포넌트', Component: S1Step1 },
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
      <h1>1장 React와 Vite</h1>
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
