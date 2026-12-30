import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';
import Layout from './components/Layout.jsx';
import MenuListPage from './pages/MenuListPage.jsx';
import MenuDetailPage from './pages/MenuDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import OrderResultPage from './pages/OrderResultPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <BrowserRouter>
      {/* TODO: 장바구니 화면들이 장바구니 상태를 같이 쓸 수 있게 CartProvider로 감싼다. */}
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<MenuListPage />} />
          <Route path="menus/:menuCode" element={<MenuDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="orders/:orderCode" element={<OrderResultPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
