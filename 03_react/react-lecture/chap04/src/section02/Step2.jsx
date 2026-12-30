// 4-2 2단계: 1단계에 더해, useState로 만든 state 카운터를 나란히 둔다.
import { useState } from 'react';

// 1. 일반 변수: 값은 바뀌지만 React가 모르므로 화면을 다시 그리지 않는다.
function VariableCounter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log('일반 변수 count:', count);
  }

  return (
    <div>
      <h2>일반 변수</h2>
      <p>수량: {count}</p>
      <button onClick={handleClick}>+1</button>
    </div>
  );
}

// 2. state: set 함수로 값을 바꾸면 React가 컴포넌트를 다시 실행해 화면을 그린다.
function StateCounter() {
  // useState(처음 값)는 [지금 값, 값을 바꾸는 함수] 배열을 돌려준다.
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>state</h2>
      <p>수량: {count}</p>
      <button onClick={handleClick}>+1</button>
    </div>
  );
}

function StateIntro() {
  return (
    <div>
      <h1>state</h1>
      <VariableCounter />
      <StateCounter />
    </div>
  );
}

export default StateIntro;
