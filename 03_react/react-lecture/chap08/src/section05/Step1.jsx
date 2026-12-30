// 8-5 1단계: 이전 방식. ignore 변수로 늦게 온 응답을 버린다. 앞 요청 자체는 끝까지 간다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenuDetail() {
  const [menuCode, setMenuCode] = useState(1);
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 이 effect가 보낸 요청의 결과를 버려야 하는지 표시한다(React 6장 6-6).
    let ignore = false;

    async function load() {
      setError(null);
      try {
        const response = await fetch(`${API_URL}/menus/${menuCode}`);
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        if (!ignore) setMenu(body);
      } catch (err) {
        if (!ignore) setError(err.message);
      }
    }

    load();

    // menuCode가 바뀌면 앞 요청의 응답을 버린다. 요청은 취소되지 않는다.
    return () => {
      ignore = true;
    };
  }, [menuCode]);

  return (
    <div>
      <h1>ignore 변수로 늦게 온 응답 버리기</h1>
      {[1, 2, 3, 99].map((code) => (
        <button key={code} onClick={() => setMenuCode(code)}>
          {code}번
        </button>
      ))}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {!error && menu && (
        <p>
          {menu.menuCode}번 {menu.menuName} {menu.menuPrice.toLocaleString()}원
        </p>
      )}
    </div>
  );
}

export default MenuDetail;
