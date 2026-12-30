// 6장 예제 목차: 주소 끝에 ?s=section01&step=1처럼 절과 단계를 붙이면 그 예제가 열린다.
// 단계는 설명 순서대로 쌓이고, 절의 마지막 단계가 완성 코드이다.
// 6-3, 6-5, 6-6 예제는 실습 API(http://localhost:8080)를 켜고 연다.
import S1Step1 from './section01/Step1.jsx';
import S1Step2 from './section01/Step2.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S2Step3 from './section02/Step3.jsx';
import S3Step1 from './section03/Step1.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S5Step3 from './section05/Step3.jsx';
import S6Step1 from './section06/Step1.jsx';
import S6Step2 from './section06/Step2.jsx';

const sections = [
  {
    id: 'section01',
    title: '6-1. 렌더링과 effect',
    steps: [
      { title: '렌더링마다 실행되는 본문', Component: S1Step1 },
      { title: 'useEffect로 탭 제목 맞추기', Component: S1Step2 },
    ],
  },
  {
    id: 'section02',
    title: '6-2. 의존성 배열',
    steps: [
      { title: '배열 없음', Component: S2Step1 },
      { title: '빈 배열', Component: S2Step2 },
      { title: '값을 넣은 배열', Component: S2Step3 },
    ],
  },
  {
    id: 'section03',
    title: '6-3. 실습 API에서 데이터 불러오기',
    steps: [{ title: 'effect에서 메뉴 목록 불러오기', Component: S3Step1 }],
  },
  {
    id: 'section04',
    title: '6-4. 정리 함수',
    steps: [
      { title: '등록만 하기(이전 방식)', Component: S4Step1 },
      { title: '정리 함수로 해제하기', Component: S4Step2 },
    ],
  },
  {
    id: 'section05',
    title: '6-5. 로딩·오류·빈 목록',
    steps: [
      { title: '데이터와 로딩', Component: S5Step1 },
      { title: '오류', Component: S5Step2 },
      { title: '빈 목록', Component: S5Step3 },
    ],
  },
  {
    id: 'section06',
    title: '6-6. 값이 바뀔 때 다시 요청하기와 경쟁 상태',
    steps: [
      { title: '값이 바뀔 때 다시 요청하기', Component: S6Step1 },
      { title: 'ignore로 이전 응답 버리기', Component: S6Step2 },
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
      <h1>6장 useEffect와 API 연동</h1>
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
