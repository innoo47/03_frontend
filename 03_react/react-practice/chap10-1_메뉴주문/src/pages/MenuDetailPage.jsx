import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { requestJson } from '../api.js';

function MenuDetailPage() {
  const { menuCode } = useParams();
  const [menu, setMenu] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [error, setError] = useState('');

  // 메뉴 하나와 카테고리 목록을 함께 불러와 카테고리 이름을 찾는다.
  useEffect(() => {
    let ignore = false;
    Promise.all([requestJson(`/api/menus/${menuCode}`), requestJson('/api/categories')])
      .then(([menuData, categories]) => {
        if (ignore) return;
        const category = categories.find((c) => c.categoryCode === menuData.categoryCode);
        setMenu(menuData);
        setCategoryName(category ? category.categoryName : '');
        setError('');
      })
      .catch((e) => {
        if (!ignore) setError(e.message);
      });
    return () => {
      ignore = true;
    };
  }, [menuCode]);

  if (error) return <p className="error">{error}</p>;
  if (!menu) return <p>불러오는 중…</p>;

  const orderable = menu.orderableStatus === 'Y';
  return (
    <section className="menu-detail">
      <h2>{menu.menuName}</h2>
      <dl>
        <dt>가격</dt>
        <dd>{menu.menuPrice.toLocaleString()}원</dd>
        <dt>카테고리</dt>
        <dd>{categoryName}</dd>
        <dt>주문 가능 여부</dt>
        <dd>{orderable ? '주문 가능' : '주문 불가'}</dd>
      </dl>
      {/* TODO: 주문 불가 메뉴는 누를 수 없게 하고, 누르면 장바구니에 담는다. */}
      <button type="button">장바구니에 담기</button>
      <p>
        <Link to="/">목록으로</Link>
      </p>
    </section>
  );
}

export default MenuDetailPage;
