import { useState } from 'react';
import './App.css';

const MAX_AMOUNT = 20;

// TODO: 수량을 바꾸는 규칙을 reducer 함수 하나로 모은다.

function App() {
  // TODO: useState 대신 useReducer로 수량을 관리한다.
  const [amount, setAmount] = useState(0);

  function handleDecrease() {
    if (amount > 0) setAmount(amount - 1);
  }

  function handleIncrease() {
    setAmount(amount + 1);
  }

  function handleReset() {
    setAmount(0);
  }

  // TODO: 「+10」 버튼을 추가한다.

  return (
    <div className="counter">
      <h1>열무김치라떼 수량</h1>
      <p className="amount">{amount}개</p>
      <button className="decrease" onClick={handleDecrease}>-</button>
      <button className="increase" onClick={handleIncrease}>+</button>
      <button className="reset" onClick={handleReset}>초기화</button>
      <p className="notice">한 번에 최대 {MAX_AMOUNT}개까지 담을 수 있습니다.</p>
    </div>
  );
}

export default App;
