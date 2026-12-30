// 2-1 2단계: 1단계에 더해, 같은 요소를 JSX로 적어 나란히 보인다.
/*
JSX란?
JavaScript XML의 줄임말로, JavaScript 안에 HTML과 비슷한 태그를 쓰게 해 주는 확장 문법이다.
JSX가 없으면 React 요소를 만들 때마다 createElement 함수를 불러야 해서 코드가 길고 읽기 어렵다.

JSX는 브라우저가 바로 읽지 못하는 문법이다.
Vite 같은 빌드 도구가 실행 전에 JSX를 createElement 호출 같은 일반 JavaScript로 바꾼다.
*/
import { createElement } from 'react';

function JsxIntro() {
  const name = '홍길동';

  // 1. createElement로 만든 요소: (태그 이름, 속성, 자식) 순서로 적는다.
  const withoutJsx = createElement(
    'div',
    { className: 'greeting' },
    createElement('h2', null, '안녕하세요!'),
    createElement('p', null, name, '님 환영합니다.'),
  );

  // 2. JSX로 만든 같은 요소: 화면에 나올 모양 그대로 적는다.
  const withJsx = (
    <div className="greeting">
      <h2>안녕하세요!</h2>
      <p>{name}님 환영합니다.</p>
    </div>
  );

  return (
    <div>
      <h1>JSX가 필요한 이유</h1>
      <h3>createElement로 만든 요소</h3>
      {withoutJsx}
      <h3>JSX로 만든 요소</h3>
      {withJsx}
    </div>
  );
}

export default JsxIntro;
