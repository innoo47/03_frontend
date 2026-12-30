// 9장 예제 목차: 절마다 주소가 /section02/처럼 절 이름으로 시작한다.
// 앞 단계는 /section02/step1/처럼 단계 이름이 더 붙고, 단계 이름이 없으면 마지막 단계(완성 코드)가 열린다.
// 다른 장처럼 ?s=section02&step=1로 열어도 /section02/step1/ 주소로 옮긴다.
import { BrowserRouter } from 'react-router';
import S1Step1 from './section01/Step1.jsx';
import S2Step1 from './section02/Step1.jsx';
import S2Step2 from './section02/Step2.jsx';
import S3Step1 from './section03/Step1.jsx';
import S3Step2 from './section03/Step2.jsx';
import S4Step1 from './section04/Step1.jsx';
import S4Step2 from './section04/Step2.jsx';
import S5Step1 from './section05/Step1.jsx';
import S5Step2 from './section05/Step2.jsx';
import S6Step1 from './section06/Step1.jsx';
import S6Step2 from './section06/Step2.jsx';
import S6Step3 from './section06/Step3.jsx';

const params = new URLSearchParams(location.search);
const query = params.get('s');
if (query) location.replace(params.get('step') ? `/${query}/step${params.get('step')}/` : `/${query}/`);

const sections = [
  {
    id: 'section01',
    title: '9-1. state로 화면 바꾸기(이전 방식)',
    steps: [{ title: 'state로 화면 고르기', Component: S1Step1 }],
  },
  {
    id: 'section02',
    title: '9-2. Routes와 Route, Link',
    steps: [
      { title: 'Routes와 Route', Component: S2Step1 },
      { title: 'Link', Component: S2Step2 },
    ],
  },
  {
    id: 'section03',
    title: '9-3. 공통 레이아웃과 NavLink',
    steps: [
      { title: '공통 레이아웃과 Outlet', Component: S3Step1 },
      { title: 'NavLink로 지금 화면 강조하기', Component: S3Step2 },
    ],
  },
  {
    id: 'section04',
    title: '9-4. useParams(실습 API를 켜고 연다)',
    steps: [
      { title: 'useParams로 주소 값 꺼내기', Component: S4Step1 },
      { title: '꺼낸 값으로 메뉴 불러오기', Component: S4Step2 },
    ],
  },
  {
    id: 'section05',
    title: '9-5. useSearchParams(실습 API를 켜고 연다)',
    steps: [
      { title: '필터 값을 state에 두기(이전 방식)', Component: S5Step1 },
      { title: '필터 값을 주소에 두기', Component: S5Step2 },
    ],
  },
  {
    id: 'section06',
    title: '9-6. useNavigate, Navigate, 404',
    steps: [
      { title: 'useNavigate', Component: S6Step1 },
      { title: 'Navigate', Component: S6Step2 },
      { title: '없는 주소: path="*"', Component: S6Step3 },
    ],
  },
];

// 마지막 단계는 /section02/, 앞 단계는 /section02/step1/로 연다.
function stepPath(section, i) {
  return i === section.steps.length - 1 ? `/${section.id}/` : `/${section.id}/step${i + 1}/`;
}

function App() {
  const [, id, second] = location.pathname.split('/');
  const section = sections.find((s) => s.id === id);
  if (section) {
    // 둘째 칸이 step1처럼 단계 이름이면 그 단계를, 아니면 마지막 단계(완성 코드)를 연다.
    const match = /^step(\d+)$/.exec(second ?? '');
    const step = (match && section.steps[Number(match[1]) - 1]) || section.steps.at(-1);
    const basename = match ? `/${id}/${second}` : `/${id}`;
    const { Component } = step;
    return (
      <>
        <a href="/">← 목차</a>
        <p>
          {section.title} › {section.steps.indexOf(step) + 1}단계 {step.title}
        </p>
        {/* 강의 예제는 절(과 단계)마다 주소 앞에 /sectionNN이 붙도록 basename을 준다. */}
        {/* 앱 하나만 있는 프로젝트에서는 basename 없이 <BrowserRouter>로 감싼다. */}
        <BrowserRouter basename={basename}>
          <Component />
        </BrowserRouter>
      </>
    );
  }
  return (
    <>
      <h1>9장 React Router</h1>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            {s.title}
            <ol>
              {s.steps.map((step, i) => (
                <li key={i}>
                  <a href={stepPath(s, i)}>{step.title}</a>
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
