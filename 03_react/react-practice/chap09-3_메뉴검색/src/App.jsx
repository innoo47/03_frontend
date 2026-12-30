import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Layout from './Layout.jsx';
import MenuSearch from './pages/MenuSearch.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/menus" replace />} />
          <Route path="menus" element={<MenuSearch />} />
          {/* TODO: 위 주소와 맞지 않는 모든 주소에서 NotFound 페이지를 보인다. */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
