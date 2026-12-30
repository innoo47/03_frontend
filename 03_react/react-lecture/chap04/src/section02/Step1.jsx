// 4-2 1단계: 일반 변수 count로 수량을 바꿔 본다(이전 방식).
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

function StateIntro() {
  return (
    <div>
      <h1>state</h1>
      <VariableCounter />
    </div>
  );
}

export default StateIntro;
