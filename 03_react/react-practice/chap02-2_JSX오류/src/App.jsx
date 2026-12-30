import "./App.css";

function App() {
  function handleOrder() {
    console.log("주문 버튼을 눌렀다");
  }

  // 이 컴포넌트에는 JSX 오류가 다섯 군데 있다.
  return (
    <>
      <h1>주문하기</h1>
      <div>
        <p className="notice">주문 전에 수량을 확인하세요.</p>
        <label htmlFor="amount">수량</label>
        <input id="amount" type="number" />
        <p style={{ fontWeight: "bold" }}>합계: 4,500원</p>
        <button onClick={handleOrder}>주문</button>
      </div>
    </>
  );
}

export default App;
