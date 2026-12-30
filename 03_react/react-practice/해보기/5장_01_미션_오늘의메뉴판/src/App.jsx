const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000 },
  { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000 },
];

function App() {
  return (
    <div>
      <h1>오늘의 메뉴판</h1>
      {/* 1. 메뉴 수를 「메뉴 4개」 모양으로 보인다. */}
      <p className="count"></p>
      <ul className="menu-board">
        {/* 2. menus의 메뉴 하나를 li 하나로 바꿔 그린다. key는 메뉴 코드이다. */}
        {/* 3. li에는 「열무김치라떼 4,500원」 모양으로 이름과 가격을 넣는다. */}
      </ul>
    </div>
  );
}

export default App;
