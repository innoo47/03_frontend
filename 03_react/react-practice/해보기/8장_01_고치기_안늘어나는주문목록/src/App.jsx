import { useReducer } from 'react';

function orderReducer(orders, action) {
  switch (action.type) {
    case 'added':
      orders.push(action.menuName);
      return orders;
    case 'cleared':
      return [];
    default:
      throw new Error('모르는 action입니다: ' + action.type);
  }
}

function App() {
  const [orders, dispatch] = useReducer(orderReducer, []);

  return (
    <div>
      <h1>주문 받기</h1>
      <button className="add-latte" onClick={() => dispatch({ type: 'added', menuName: '열무김치라떼' })}>
        열무김치라떼 주문
      </button>
      <button className="add-smoothie" onClick={() => dispatch({ type: 'added', menuName: '우럭스무디' })}>
        우럭스무디 주문
      </button>
      <p className="count">주문 {orders.length}개</p>
      <ul className="orders">
        {orders.map((menuName, index) => (
          <li key={index}>{menuName}</li>
        ))}
      </ul>
      <button className="clear" onClick={() => dispatch({ type: 'cleared' })}>
        모두 지우기
      </button>
    </div>
  );
}

export default App;
