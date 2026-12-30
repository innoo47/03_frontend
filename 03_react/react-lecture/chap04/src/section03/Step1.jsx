// 4-3 1단계: 핸들러 안에서 setCount(count + 1)을 세 번 불러 본다.
import { useState } from 'react';

function StateSnapshot() {
  const [count, setCount] = useState(0);

  // 1. 문제: 세 줄 모두 이번 화면의 count(예: 0)를 읽으므로 0 + 1을 세 번 부탁한다.
  function handleWrongAddThree() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // set 함수를 부른 직후에도 count는 이번 화면의 값 그대로다.
    console.log('set 함수를 부른 직후 count:', count);
  }

  return (
    <div>
      <h1>state는 스냅숏</h1>
      <p>수량: {count}</p>
      <button onClick={handleWrongAddThree}>+3 (값으로)</button>
      <button onClick={() => setCount(0)}>처음으로</button>
    </div>
  );
}

export default StateSnapshot;
