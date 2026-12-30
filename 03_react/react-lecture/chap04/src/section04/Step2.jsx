// 4-4 2단계: 1단계에 더해, state를 공통 부모로 끌어올린 카운터를 둔다.
import { useState } from 'react';

// 1. state를 각자 가진 카운터: 두 카운터의 값이 따로 움직인다.
function OwnCounter({ label }) {
  const [count, setCount] = useState(0);

  return (
    <p>
      {label}: {count}개 <button onClick={() => setCount(count + 1)}>+1</button>
    </p>
  );
}

// 2. state가 없는 카운터: 값과 바꾸는 함수를 props로 받는다.
function SharedCounter({ label, count, onIncrease }) {
  return (
    <p>
      {label}: {count}개 <button onClick={onIncrease}>+1</button>
    </p>
  );
}

function LiftingState() {
  // 두 자식이 함께 볼 값은 두 자식의 공통 부모가 가진다.
  const [count, setCount] = useState(0);

  function handleIncrease() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>state 끌어올리기</h1>

      <h2>각자 가진 state</h2>
      <OwnCounter label="주문 화면" />
      <OwnCounter label="장바구니" />

      <h2>부모로 끌어올린 state</h2>
      <SharedCounter label="주문 화면" count={count} onIncrease={handleIncrease} />
      <SharedCounter label="장바구니" count={count} onIncrease={handleIncrease} />
    </div>
  );
}

export default LiftingState;
