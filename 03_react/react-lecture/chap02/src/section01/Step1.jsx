// 2-1 1단계: JSX 없이 createElement로 화면 요소를 만든다(이전 방식).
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

  // 화면 전체도 createElement로 적으면 괄호가 한 겹씩 더 깊어진다.
  return createElement(
    'div',
    null,
    createElement('h1', null, 'JSX가 필요한 이유'),
    createElement('h3', null, 'createElement로 만든 요소'),
    withoutJsx,
  );
}

export default JsxIntro;
