import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { requestJson } from '../api.js';

function MenuListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryCode = searchParams.get('categoryCode') ?? '';
  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 카테고리는 처음 한 번만 불러온다. 메뉴가 들어 있는 하위 카테고리만 고른다.
  useEffect(() => {
    let ignore = false;
    requestJson('/api/categories')
      .then((data) => {
        if (!ignore) setCategories(data.filter((category) => category.refCategoryCode !== null));
      })
      .catch((e) => {
        if (!ignore) setError(e.message);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // 고른 카테고리가 바뀔 때마다 메뉴를 다시 불러온다.
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    const query = categoryCode ? `?categoryCode=${categoryCode}` : '';
    requestJson(`/api/menus${query}`)
      .then((data) => {
        if (ignore) return;
        setMenus(data);
        setError('');
      })
      .catch((e) => {
        if (!ignore) setError(e.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [categoryCode]);

  // 고른 카테고리는 주소의 ?categoryCode=에 둔다. 뒤로 가기를 누르면 앞의 카테고리로 돌아간다.
  function handleCategoryChange(e) {
    const value = e.target.value;
    setSearchParams(value ? { categoryCode: value } : {});
  }

  return (
    <section>
      <h2>메뉴</h2>
      <label htmlFor="category">카테고리 </label>
      <select id="category" value={categoryCode} onChange={handleCategoryChange}>
        <option value="">전체</option>
        {categories.map((category) => (
          <option key={category.categoryCode} value={category.categoryCode}>
            {category.categoryName}
          </option>
        ))}
      </select>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>불러오는 중…</p>
      ) : (
        <ul className="menu-list">
          {menus.map((menu) => (
            <li key={menu.menuCode}>
              <Link to={`/menus/${menu.menuCode}`}>{menu.menuName}</Link>
              <span>{menu.menuPrice.toLocaleString()}원</span>
              {menu.orderableStatus === 'N' && <span className="sold-out">주문 불가</span>}
              {/* TODO: 주문 불가 메뉴는 누를 수 없게 하고, 누르면 장바구니에 담는다. */}
              <button type="button">담기</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MenuListPage;
