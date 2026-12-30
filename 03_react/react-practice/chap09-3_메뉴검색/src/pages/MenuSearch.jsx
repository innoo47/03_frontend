import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function MenuSearch() {
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState(null);

  // TODO: 검색어를 state가 아니라 주소의 ?keyword= 값으로 바꾼다.
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${API_URL}/menus`, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setMenus(body);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get('keyword').trim();
    setKeyword(value);
  }

  const shownMenus = menus.filter((menu) => menu.menuName.includes(keyword));

  return (
    <section>
      <h2>메뉴 검색</h2>
      <form onSubmit={handleSubmit}>
        <input id="keyword" name="keyword" defaultValue={keyword} placeholder="메뉴 이름" />
        <button>검색</button>
      </form>
      {error && <p className="error">{error}</p>}
      {keyword && (
        <p className="result-info">
          「{keyword}」 검색 결과 {shownMenus.length}개
        </p>
      )}
      {shownMenus.length === 0 ? (
        <p className="empty">검색 결과가 없습니다.</p>
      ) : (
        <ul className="menu-list">
          {shownMenus.map((menu) => (
            <li key={menu.menuCode}>
              {menu.menuName} {menu.menuPrice.toLocaleString()}원
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MenuSearch;
