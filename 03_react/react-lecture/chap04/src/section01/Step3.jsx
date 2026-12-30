// 4-1 3단계: 2단계에 더해, 핸들러가 받은 이벤트 객체에서 입력한 글자와 누른 키를 읽는다.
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
    </div>
  );
}

export default EventBasic;
