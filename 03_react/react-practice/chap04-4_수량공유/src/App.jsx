import QuantityControl from './components/QuantityControl.jsx';
import OrderSummary from './components/OrderSummary.jsx';
import './App.css';

const menu = { menuName: '열무김치라떼', menuPrice: 4500 };

function App() {
  // TODO: 두 컴포넌트가 함께 볼 수량 state를 여기에 둔다.

  return (
    <div>
      <h1>{menu.menuName} 주문</h1>
      <div className="order">
        {/* TODO: 수량과 수량을 바꾸는 함수를 props로 넘긴다. */}
        <QuantityControl />
        {/* TODO: 수량과 가격을 props로 넘긴다. */}
        <OrderSummary />
      </div>
    </div>
  );
}

export default App;
