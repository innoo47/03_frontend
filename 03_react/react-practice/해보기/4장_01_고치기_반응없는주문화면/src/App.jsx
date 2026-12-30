function App() {
  function handleOrder() {
    console.log('주문 버튼을 눌렀다');
  }

  function handleMemo(e) {
    console.log(`요청 사항: ${e.target.value}`);
  }

  return (
    <div>
      <h1>김치찌개 주문</h1>
      <input className="memo" placeholder="요청 사항" onchange={handleMemo} />
      <button className="order" onclick={handleOrder}>
        주문하기
      </button>
    </div>
  );
}

export default App;
