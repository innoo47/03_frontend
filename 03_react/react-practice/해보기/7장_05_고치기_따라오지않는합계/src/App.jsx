import { useCallback, useMemo, useState } from 'react';

const menu = { name: '코다리마늘빵', price: 7000 };

function QuantityButtons({ onMinus, onPlus }) {
  return (
    <p>
      <button className="minus" onClick={onMinus}>
        -1
      </button>{' '}
      <button className="plus" onClick={onPlus}>
        +1
      </button>
    </p>
  );
}

function App() {
  const [quantity, setQuantity] = useState(1);
  const [coupon, setCoupon] = useState(false);

  const discount = useMemo(() => (coupon ? 1000 : 0), [coupon]);
  const total = useMemo(() => menu.price * quantity - discount, [discount]);

  const handleMinus = useCallback(() => {
    setQuantity((q) => Math.max(1, q - 1));
  }, []);

  const handlePlus = useCallback(() => {
    setQuantity((q) => q + 1);
  }, []);

  return (
    <div>
      <h1>{menu.name}</h1>
      <p className="quantity">수량: {quantity}개</p>
      <QuantityButtons onMinus={handleMinus} onPlus={handlePlus} />
      <label>
        <input id="coupon" type="checkbox" checked={coupon} onChange={(e) => setCoupon(e.target.checked)} /> 1,000원 할인
        쿠폰
      </label>
      <p className="total">합계: {total.toLocaleString()}원</p>
    </div>
  );
}

export default App;
