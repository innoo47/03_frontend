import './App.css';

const menu = { menuName: '열무김치라떼', menuPrice: 4500 };

function App() {
  // TODO: 수량을 state로 만든다. 처음 값은 0이다.
  const quantity = 0;

  // TODO: − 버튼과 + 버튼의 핸들러를 만들어 버튼에 연결한다. 수량은 0보다 작아지지 않는다.

  return (
    <div className="order-card">
      <h2>{menu.menuName}</h2>
      <div className="quantity-box">
        <button type="button" className="minus">
          −
        </button>
        <span className="quantity">{quantity}</span>
        <button type="button" className="plus">
          +
        </button>
      </div>
      <p className="total">합계: {(menu.menuPrice * quantity).toLocaleString()}원</p>
    </div>
  );
}

export default App;
