// 4-1 4단계: 3단계에 더해, 인수가 필요한 핸들러를 화살표 함수로 감싸 넘긴다.
/*
React의 이벤트 처리
1. 이벤트 속성 이름은 camelCase로 쓴다(onclick → onClick).
2. 속성 값에는 문자열이 아니라 함수를 넘긴다.
3. 핸들러는 이벤트 객체를 받는다. e.target은 이벤트가 일어난 요소이다.
*/
function EventBasic() {
  // 1. 클릭: 함수를 만들어 두고 이름만 넘긴다.
  function handleClick() {
    console.log('버튼을 눌렀다');
  }

  // 2. 입력: 입력 칸의 글자는 e.target.value에 있다.
  function handleChange(e) {
    console.log('입력한 글자:', e.target.value);
  }

  // 3. 키보드: 누른 키 이름은 e.key에 있다.
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      console.log('Enter를 눌렀다');
    }
  }

  return (
    <div>
      <h1>이벤트 처리</h1>

      <h2>클릭</h2>
      <button onClick={handleClick}>눌러 보기</button>

      <h2>입력</h2>
      <input type="text" placeholder="글자를 입력한다" onChange={handleChange} />

      <h2>키보드</h2>
      <input type="text" placeholder="Enter를 누른다" onKeyDown={handleKeyDown} />

      <h2>인수를 넘기는 핸들러</h2>
      {/* 인수가 필요하면 화살표 함수로 감싼다. 감싸지 않으면 화면을 그릴 때 바로 실행된다. */}
      <button onClick={() => console.log('식사를 골랐다')}>식사</button>
      <button onClick={() => console.log('음료를 골랐다')}>음료</button>
    </div>
  );
}

export default EventBasic;
