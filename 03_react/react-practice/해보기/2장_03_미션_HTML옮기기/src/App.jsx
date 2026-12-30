/*
옮길 HTML:

<h1>주문 요청</h1>
<!-- 요청 사항은 50자까지 받는다 -->
<label for="memo">요청 사항</label>
<input id="memo" class="memo" type="text" placeholder="얼음 적게">
<br>
<p class="notice">요청 사항은 50자까지 적을 수 있다.</p>
<button onclick="handleSend()">요청 보내기</button>
*/

const isOpen = true;

function App() {
  function handleSend() {
    console.log("요청을 보냈다");
  }

  return (
    <div>
      {/* 1. 위 HTML의 h1과 label, input, br을 JSX 규칙에 맞게 옮긴다. */}
      <h1>주문 요청</h1>
      {/* 요청 사항은 50자까지 받는다 */}
      <label htmlFor="memo">요청 사항</label>
      <input
        id="memo"
        className="memo"
        type="text"
        placeholder="얼음 적게"
      ></input>
      <br />
      <p className="notice">요청 사항은 50자까지 적을 수 있다.</p>
      <button onClick={handleSend}>요청 보내기</button>
      <p>{isOpen ? "지금 주문할 수 있다" : "영업 시간이 아니다"}</p>
      {/* 2. HTML 주석을 JSX 주석으로 바꿔 옮긴다. */}
      {/* 3. 안내 문단을 옮긴다. */}
      {/* 4. 버튼을 옮기고, 누르면 handleSend가 실행되게 한다. */}
    </div>
  );
}

export default App;
