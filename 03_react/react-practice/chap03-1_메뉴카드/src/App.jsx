import './App.css';

// TODO: name과 price를 props로 받아 카드에 보인다.
function MenuCard() {
  return (
    <div className="menu-card">
      <h3>열무김치라떼</h3>
      <p className="price">4,500원</p>
    </div>
  );
}

function App() {
  return (
    <main>
      <h1>오늘의 메뉴</h1>
      <div className="menu-list">
        {/* TODO: 카드마다 다른 메뉴 이름과 가격을 넘긴다. */}
        <MenuCard />
        <MenuCard />
        <MenuCard />
      </div>
    </main>
  );
}

export default App;
