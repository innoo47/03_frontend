import { useState } from 'react';

const prices = { 열무김치라떼: '4,500원', 우럭스무디: '5,000원', 홍어마카롱: '9,000원' };

function MenuTabs({ selected, onSelect }) {
  return (
    <div className="tabs">
      <button className={selected === '열무김치라떼' ? 'active' : ''} onClick={() => onSelect('열무김치라떼')}>
        열무김치라떼
      </button>{' '}
      <button className={selected === '우럭스무디' ? 'active' : ''} onClick={() => onSelect('우럭스무디')}>
        우럭스무디
      </button>{' '}
      <button className={selected === '홍어마카롱' ? 'active' : ''} onClick={() => onSelect('홍어마카롱')}>
        홍어마카롱
      </button>
    </div>
  );
}

function MenuDetail({ selected }) {
  return (
    <p className="detail">
      {selected}: {prices[selected]}
    </p>
  );
}

function App() {
  // 1. 고른 메뉴 이름을 state로 만든다(처음 값은 '열무김치라떼').

  return (
    <div>
      <h1>메뉴 고르기</h1>
      {/* 2. MenuTabs에 고른 메뉴와, 고른 메뉴를 바꾸는 함수를 props로 넘긴다. */}
      <MenuTabs />
      {/* 3. MenuDetail에 고른 메뉴를 props로 넘긴다. */}
      <MenuDetail />
    </div>
  );
}

export default App;
