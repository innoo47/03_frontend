import { useEffect, useState } from 'react';

function App() {
  const [menuName, setMenuName] = useState('열무김치라떼');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    document.title = `${menuName} ${quantity}개 주문 중`;
  }, [quantity]);

  return (
    <div>
      <h1>주문</h1>
      <div className="menus">
        <button onClick={() => setMenuName('열무김치라떼')}>열무김치라떼</button>{' '}
        <button onClick={() => setMenuName('우럭스무디')}>우럭스무디</button>{' '}
        <button onClick={() => setMenuName('홍어마카롱')}>홍어마카롱</button>
      </div>
      <p className="summary">
        {menuName} {quantity}개
      </p>
      <button className="plus" onClick={() => setQuantity(quantity + 1)}>
        수량 +1
      </button>
    </div>
  );
}

export default App;
