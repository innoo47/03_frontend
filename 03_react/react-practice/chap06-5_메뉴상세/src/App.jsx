import { useEffect, useState } from 'react';
import { fetchMenu } from './api.js';
import './App.css';

function App() {
  const [menuCode, setMenuCode] = useState('');
  // TODO: 불러온 메뉴, 로딩 여부, 오류 문구를 담을 state를 만든다.

  // TODO: menuCode가 바뀔 때마다 fetchMenu(menuCode)로 메뉴를 불러온다.
  //       늦게 도착한 앞 요청의 결과가 화면을 덮어쓰지 않게 한다.

  return (
    <div>
      <h1>메뉴 상세</h1>
      <label htmlFor="menu-code">메뉴 코드 </label>
      <input id="menu-code" type="number" value={menuCode} onChange={(e) => setMenuCode(e.target.value)} />
      {/* TODO: 안내·로딩·오류·메뉴 상세 중 하나를 보인다. */}
    </div>
  );
}

export default App;
