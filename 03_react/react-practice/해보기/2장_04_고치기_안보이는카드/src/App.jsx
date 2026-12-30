function menuCard() {
  return (
    <div className="menu-card">
      <h3>생갈치쉐이크</h3>
      <p>6,000원</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>오늘의 메뉴</h1>
      <menuCard />
      <menuCard />
    </div>
  );
}

export default App;
