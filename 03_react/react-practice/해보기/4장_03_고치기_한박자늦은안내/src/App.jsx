import { useState } from 'react';

function App() {
  const [quantity, setQuantity] = useState(0);
  const [message, setMessage] = useState('메뉴를 담아 보세요.');

  function handleAdd() {
    setQuantity(quantity + 1);
    setMessage(`장바구니에 ${quantity}개를 담았습니다.`);
  }

  return (
    <div>
      <h1>장바구니</h1>
      <p className="quantity">수량: {quantity}</p>
      <p className="message">{message}</p>
      <button className="add" onClick={handleAdd}>
        담기
      </button>
    </div>
  );
}

export default App;
