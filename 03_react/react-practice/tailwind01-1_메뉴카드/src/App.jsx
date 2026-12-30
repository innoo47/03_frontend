const menu = { menuName: '흑마늘아메리카노', menuPrice: 9000, categoryName: '커피' };

function App() {
  // TODO: 디자인 명세대로 Tailwind 클래스를 붙인다.
  return (
    <div>
      <article>
        <p>{menu.categoryName}</p>
        <h2>{menu.menuName}</h2>
        <p>{menu.menuPrice.toLocaleString()}원</p>
      </article>
    </div>
  );
}

export default App;
