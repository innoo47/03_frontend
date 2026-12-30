// 1. useState를 import한다.

function App() {
  // 2. 요청 사항 글자를 담을 state를 만든다(처음 값은 빈 문자열).

  return (
    <div>
      <h1>주문 요청 사항</h1>
      {/* 3. 입력 칸의 value에 state를 넣고, onChange에서 state를 바꾼다. */}
      <input id="request" placeholder="요청 사항" />
      {/* 4. 입력한 글자 수를 「10 / 20자」 모양으로 보인다. */}
      <p className="length"></p>
      {/* 5. 「지우기」를 누르면 입력 칸을 비운다. */}
      <button className="clear">지우기</button>
    </div>
  );
}

export default App;
