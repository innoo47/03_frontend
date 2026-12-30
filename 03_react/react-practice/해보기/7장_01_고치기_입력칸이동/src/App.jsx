function QuantityBox({ menuName }) {
  function handleFocus() {
    document.querySelector('#amount').focus();
  }

  return (
    <div className="box">
      <h2>{menuName}</h2>
      <input id="amount" type="number" defaultValue={1} />
      <button onClick={handleFocus}>수량 칸으로</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>수량 정하기</h1>
      <QuantityBox menuName="민트미역국" />
      <QuantityBox menuName="생마늘샐러드" />
    </div>
  );
}

export default App;
