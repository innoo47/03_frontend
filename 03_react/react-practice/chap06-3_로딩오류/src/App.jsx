import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [menus, setMenus] = useState([]);
  // TODO: 로딩 중인지, 오류 문구가 무엇인지 담을 state를 만든다.

  // TODO: 처음 화면에 나타난 뒤 GET /api/menus로 메뉴를 불러온다.

  return (
    <div>
      <h1>메뉴 목록</h1>
      {/* TODO: 로딩 중이면 로딩 문구, 오류가 있으면 오류 문구, 아니면 메뉴 수와 목록을 보인다. */}
      <ul className="menu-list"></ul>
    </div>
  );
}

export default App;
