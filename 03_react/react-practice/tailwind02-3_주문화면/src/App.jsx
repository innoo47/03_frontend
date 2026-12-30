// TODO: App.css의 규칙을 같은 모양의 Tailwind 클래스로 옮기고, App.css와 import 줄을 지운다.
// TODO: 좁은 화면에서는 장바구니가 목록 아래로 내려가고, 768px 이상에서는 목록 오른쪽에 놓이게 한다.
import './App.css';
import { CartProvider } from './cart/CartContext.jsx';
import MenuList from './components/MenuList.jsx';
import CartPanel from './components/CartPanel.jsx';

function App() {
  return (
    <CartProvider>
      <header className="site-header">
        <h1>메뉴 주문</h1>
      </header>
      <main className="layout">
        <MenuList />
        <CartPanel />
      </main>
    </CartProvider>
  );
}

export default App;
