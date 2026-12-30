// 4-1 1단계: DOM 3장처럼 요소를 찾아 핸들러를 등록해 본다(이전 방식).
function EventBasic() {
  // 이 줄은 React가 버튼을 화면에 넣기 전에 실행되므로, 찾을 버튼이 아직 없다.
  const $btn = document.querySelector('#click-btn');
  console.log('찾은 버튼:', $btn);

  if ($btn) {
    $btn.addEventListener('click', () => console.log('버튼을 눌렀다'));
  }

  return (
    <div>
      <h1>이벤트 처리</h1>

      <h2>클릭</h2>
      <button id="click-btn">눌러 보기</button>
    </div>
  );
}

export default EventBasic;
