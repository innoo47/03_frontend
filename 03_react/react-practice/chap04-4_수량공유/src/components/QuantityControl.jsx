import { useState } from 'react';

// TODO: 수량 state를 App으로 옮기고, 수량과 수량을 바꾸는 함수를 props로 받는다.
function QuantityControl() {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="quantity-control">
      <h2>수량</h2>
      <div>
        <button type="button" className="minus" onClick={() => setQuantity(Math.max(quantity - 1, 0))}>
          −
        </button>
        <span className="quantity">{quantity}</span>
        <button type="button" className="plus" onClick={() => setQuantity(quantity + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

export default QuantityControl;
