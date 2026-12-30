import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [menuCode, setMenuCode] = useState(1);
  const [menu, setMenu] = useState(null);

  // 1. menuCode가 바뀔 때마다 GET /api/menus/{메뉴 코드}로 메뉴 하나를 불러와 menu에 넣는다.
  // 2. 정리 함수에서 ignore를 true로 바꿔, 늦게 온 앞 메뉴의 응답은 버린다.

  return (
    <div>
      <h1>메뉴 넘겨 보기</h1>
      <p className="code">메뉴 코드: {menuCode}</p>
      {/* 3. menu가 있으면 h2에 메뉴 이름을, p.price에 「가격: 4,500원」을 보인다. */}
      <button className="prev" onClick={() => setMenuCode(menuCode - 1)} disabled={menuCode === 1}>
        이전
      </button>{' '}
      <button className="next" onClick={() => setMenuCode(menuCode + 1)} disabled={menuCode === 21}>
        다음
      </button>
    </div>
  );
}

export default App;
