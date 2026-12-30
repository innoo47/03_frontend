import { createElement } from 'react';

function App() {
  const menuName = '열무김치라떼';

  // 1. 아래 createElement 코드를 같은 모양의 JSX로 바꾼다.
  const card = createElement(
    'div',
    { className: 'menu-card' },
    createElement('h2', null, menuName),
    createElement('p', { className: 'desc' }, '시원한 열무김치와 우유를 섞었다.'),
  );

  // 2. JSX로 바꾼 카드의 설명 문단 아래에 「가격: 4,500원」 문단(className은 price)을 넣는다.
  // 3. 맨 위 import 줄이 더는 쓰이지 않으면 지운다.

  return (
    <div>
      <h1>오늘의 메뉴</h1>
      {card}
    </div>
  );
}

export default App;
