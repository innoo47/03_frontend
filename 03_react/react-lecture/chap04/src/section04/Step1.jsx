// 4-4 1단계: 주문 화면과 장바구니가 수량 state를 각자 가진다.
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

function LiftingState() {
  return (
    <div>
      <h1>state 끌어올리기</h1>

      <h2>각자 가진 state</h2>
      <OwnCounter label="주문 화면" />
      <OwnCounter label="장바구니" />
    </div>
  );
}

export default LiftingState;
