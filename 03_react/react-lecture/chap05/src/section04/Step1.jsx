// 5-4 1단계: DOM 3장처럼 버튼을 누를 때 입력 칸에서 값을 읽어 온다(이전 방식).
function ControlledForm() {
  function handleRead() {
    // 버튼을 누른 순간에만 입력 칸(DOM)에서 값을 읽는다.
    const $input = document.querySelector('#nickname');
    console.log('읽어 온 별명:', $input.value);
  }

  return (
    <div>
      <h1>제어 컴포넌트</h1>

      <h2>1. 입력 칸 하나</h2>
      <input id="nickname" placeholder="영문 별명" />
      <button onClick={handleRead}>별명 읽기</button>
    </div>
  );
}

export default ControlledForm;
