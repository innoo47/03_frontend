// 4-1 2단계: 1단계의 요소 찾기를 지우고, onClick 속성에 함수를 넘긴다.
function EventBasic() {
  // 1. 클릭: 함수를 만들어 두고 이름만 넘긴다.
  function handleClick() {
    console.log('버튼을 눌렀다');
  }

  return (
    <div>
      <h1>이벤트 처리</h1>

      <h2>클릭</h2>
      <button onClick={handleClick}>눌러 보기</button>
    </div>
  );
}

export default EventBasic;
