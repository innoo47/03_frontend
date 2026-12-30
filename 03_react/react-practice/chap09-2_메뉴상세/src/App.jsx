import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import MenuList from './pages/MenuList.jsx';
import MenuDetail from './pages/MenuDetail.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <h1>그리디 식당 메뉴</h1>
      <Routes>
        <Route index element={<Navigate to="/menus" replace />} />
        <Route path="menus" element={<MenuList />} />
        {/* TODO: /menus/메뉴코드 주소에서 MenuDetail을 보인다. */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
