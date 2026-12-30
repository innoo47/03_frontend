// 8-5 2단계: 1단계의 ignore 변수 대신 AbortController로 앞 요청을 취소한다.
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenuDetail() {
  const [menuCode, setMenuCode] = useState(1);
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. 요청마다 AbortController를 하나 만든다.
    const controller = new AbortController();

    async function load() {
      setError(null);
      try {
        // 2. signal을 fetch에 넘기면 abort()로 이 요청을 취소할 수 있다.
        const response = await fetch(`${API_URL}/menus/${menuCode}`, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setMenu(body);
      } catch (err) {
        // 3. 취소한 요청은 AbortError로 끝난다. 오류로 보이지 않는다.
        if (err.name === 'AbortError') {
          console.log(`${menuCode}번 요청을 취소했다`);
          return;
        }
        setError(err.message);
      }
    }

    load();

    // 4. menuCode가 바뀌거나 화면에서 사라지면 앞 요청을 취소한다.
    return () => controller.abort();
  }, [menuCode]);

  return (
    <div>
      <h1>AbortController로 앞 요청 취소하기</h1>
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
