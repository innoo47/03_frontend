import { useState } from 'react';
import './App.css';

const categories = [
  { categoryCode: 8, categoryName: '커피' },
  { categoryCode: 9, categoryName: '쥬스' },
  { categoryCode: 10, categoryName: '기타' },
];

const initialForm = { menuName: '', menuPrice: '', categoryCode: '8', orderable: true };

function App() {
  const [menus, setMenus] = useState([
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8, orderableStatus: 'Y' },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, categoryCode: 10, orderableStatus: 'Y' },
  ]);
  // TODO: 폼 칸 네 개의 값을 객체 state 하나로 둔다(처음 값은 initialForm).

  // TODO: 오류 문구를 담을 state를 만든다.

  // TODO: 제출하면 값을 검사하고, 통과하면 목록 끝에 메뉴를 추가한다.

  function categoryName(code) {
    return categories.find((category) => category.categoryCode === code).categoryName;
  }

  return (
    <div>
      <h1>메뉴 등록</h1>
      <form className="menu-form">
        <p>
          <label htmlFor="menu-name">메뉴 이름 </label>
          <input id="menu-name" name="menuName" placeholder="예: 한라봉에이드" />
        </p>
        <p>
          <label htmlFor="menu-price">가격 </label>
          <input id="menu-price" name="menuPrice" type="number" />
        </p>
        <p>
          <label htmlFor="category">카테고리 </label>
          <select id="category" name="categoryCode">
            {categories.map((category) => (
              <option key={category.categoryCode} value={category.categoryCode}>
                {category.categoryName}
              </option>
            ))}
          </select>
        </p>
        <p>
          <label>
            <input id="orderable" name="orderable" type="checkbox" /> 주문 가능
          </label>
        </p>
        <button>등록</button>
      </form>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원 ({categoryName(menu.categoryCode)})
            {menu.orderableStatus === 'N' && <span className="badge">품절</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
