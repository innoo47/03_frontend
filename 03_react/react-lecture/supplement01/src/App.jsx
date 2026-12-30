// 보충 1장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 모든 예제는 실습 API(http://localhost:8080)를 켜고 연다.
import S1Step1 from './section01/Step1.jsx';
import S2Step1 from './section02/Step1.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '1-1. useFetch의 한계',
    steps: [{ title: 'useFetch로 불러오기(이전 방식)', Component: S1Step1 }],
  },
  {
    id: 'section02',
    title: '1-2. useQuery',
    steps: [{ title: 'useQuery로 불러오기', Component: S2Step1 }],
  },
  {
    id: 'section03',
    title: '1-3. queryKey와 staleTime',
    steps: [
      { title: 'queryKey에 조건 넣기', Component: S3Step1 },
      { title: 'staleTime으로 다시 요청 줄이기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '1-4. useMutation',
    steps: [
      { title: '서버 데이터 바꾸기', Component: S4Step1 },
      { title: '바꾼 뒤 목록 다시 불러오기', Component: S4Step2 },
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
      <h1>보충 1장 TanStack Query</h1>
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
