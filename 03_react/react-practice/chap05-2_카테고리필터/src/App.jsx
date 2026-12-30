import './App.css';

const categories = [
  { categoryCode: 4, categoryName: '한식' },
  { categoryCode: 8, categoryName: '커피' },
  { categoryCode: 10, categoryName: '기타' },
];

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, categoryCode: 10 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000, categoryCode: 10 },
  { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, categoryCode: 4 },
  { menuCode: 6, menuName: '생마늘샐러드', menuPrice: 12000, categoryCode: 4 },
  { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, categoryCode: 4 },
  { menuCode: 11, menuName: '정어리빙수', menuPrice: 10000, categoryCode: 10 },
  { menuCode: 16, menuName: '흑마늘아메리카노', menuPrice: 9000, categoryCode: 8 },
];

function App() {
  // TODO: 고른 카테고리를 state로 두고, 그 카테고리의 메뉴만 거른다.

  return (
    <div>
      <h1>카테고리별 메뉴</h1>
      <div className="filter">
        <label htmlFor="category">카테고리 </label>
        <select id="category">
          <option value="all">전체</option>
          {categories.map((category) => (
            <option key={category.categoryCode} value={category.categoryCode}>
              {category.categoryName}
            </option>
          ))}
        </select>
      </div>
      <p className="count">메뉴 {menus.length}개</p>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>
            {menu.menuName} {menu.menuPrice.toLocaleString()}원
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
