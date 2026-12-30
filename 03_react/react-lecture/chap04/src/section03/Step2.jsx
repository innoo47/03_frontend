// 4-3 2단계: 1단계에 더해, 업데이트 함수로 3을 더하는 버튼을 둔다.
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

  // 2. 해결: 업데이트 함수를 넘기면 React가 바로 앞 결과(prev)를 넣어 차례로 실행한다.
  function handleRightAddThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
    <div>
      <h1>state는 스냅숏</h1>
      <p>수량: {count}</p>
      <button onClick={handleWrongAddThree}>+3 (값으로)</button>
      <button onClick={handleRightAddThree}>+3 (업데이트 함수로)</button>
      <button onClick={() => setCount(0)}>처음으로</button>
    </div>
  );
}

export default StateSnapshot;
