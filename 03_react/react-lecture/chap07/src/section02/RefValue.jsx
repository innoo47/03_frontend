import { useRef, useState } from 'react';

function RefValue() {
  console.log('RefValue를 다시 그렸다');

  // 세 가지 값을 비교한다: state, 일반 변수, ref
  const [count, setCount] = useState(0);
  let variable = 0;
  const countRef = useRef(0);

  // ref 값은 렌더링 중에 읽지 않는다. 화면에 보일 때는 state로 옮긴다.
  const [checkedRef, setCheckedRef] = useState(0);

  function increaseState() {
    setCount(count + 1); // state가 바뀌면 컴포넌트를 다시 그린다.
  }

  function increaseVariable() {
    variable += 1; // 다시 그리면 0으로 돌아간다.
    console.log('variable:', variable);
  }

  function increaseRef() {
    countRef.current += 1; // 다시 그려도 값이 남고, 바꿔도 다시 그리지 않는다.
    console.log('countRef.current:', countRef.current);
  }

  function checkRef() {
    setCheckedRef(countRef.current);
  }

  return (
    <div>
      <h1>다시 그리지 않는 값 보관하기</h1>
      <p>state count: {count}</p>
      <p>마지막으로 확인한 ref 값: {checkedRef}</p>
      <button onClick={increaseState}>state +1</button>
      <button onClick={increaseVariable}>변수 +1</button>
      <button onClick={increaseRef}>ref +1</button>
      <button onClick={checkRef}>ref 값 확인</button>
    </div>
  );
}

export default RefValue;
