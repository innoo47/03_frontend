import { useEffect, useState } from 'react';
import { requestJson } from '../api.js';
import { useCart } from '../cart/CartContext.jsx';

function MenuList() {
  const [categoryCode, setCategoryCode] = useState('');
  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState('');
  const { dispatch } = useCart();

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
    const query = categoryCode ? `?categoryCode=${categoryCode}` : '';
    requestJson(`/api/menus${query}`)
      .then((data) => {
        if (ignore) return;
        setMenus(data);
        setError('');
      })
      .catch((e) => {
        if (!ignore) setError(e.message);
      });
    return () => {
      ignore = true;
    };
  }, [categoryCode]);

  return (
    <section id="menus" className="menus">
      <h2>메뉴</h2>
      <select
        id="category"
        className="category-select"
        value={categoryCode}
        onChange={(e) => setCategoryCode(e.target.value)}
      >
        <option value="">전체</option>
        {categories.map((category) => (
          <option key={category.categoryCode} value={category.categoryCode}>
            {category.categoryName}
          </option>
        ))}
      </select>
      {error && <p className="error">{error}</p>}
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.menuCode} className="menu-card">
            <div>
              <span className="menu-name">{menu.menuName}</span>
              {menu.orderableStatus === 'N' && <span className="sold-out">주문 불가</span>}
              <p className="menu-price">{menu.menuPrice.toLocaleString()}원</p>
            </div>
            <button
              type="button"
              className="add-button"
              disabled={menu.orderableStatus === 'N'}
              onClick={() => dispatch({ type: 'added', menu })}
            >
              담기
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MenuList;
