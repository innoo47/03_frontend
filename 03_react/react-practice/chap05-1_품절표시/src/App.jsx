import './App.css';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
  { menuCode: 6, menuName: '생마늘샐러드', menuPrice: 12000, orderableStatus: 'Y' },
  { menuCode: 10, menuName: '코다리마늘빵', menuPrice: 7000, orderableStatus: 'N' },
  { menuCode: 13, menuName: '직화구이젤라또', menuPrice: 8000, orderableStatus: 'Y' },
];

function App() {
  return (
    <div>
      <h1>오늘의 메뉴</h1>
      {/* TODO: menus 배열로 메뉴 목록을 그린다. */}
      <ul className="menu-list"></ul>
      {/* TODO: 주문할 수 있는 메뉴 수를 보인다. */}
      <p className="summary"></p>
    </div>
  );
}

export default App;
