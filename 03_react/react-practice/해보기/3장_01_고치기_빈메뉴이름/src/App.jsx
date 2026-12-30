function MenuCard(props) {
  return (
    <div className="menu-card">
      <h3>{props.menuName}</h3>
      <p className="price">{props.price.toLocaleString()}원</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>오늘의 메뉴</h1>
      <MenuCard name="열무김치라떼" price={4500} />
      <MenuCard name="우럭스무디" price={5000} />
      <MenuCard name="한우딸기국밥" price={20000} />
    </div>
  );
}

export default App;
