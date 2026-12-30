const menu = { name: "우럭스무디", price: 5000, isNew: true };

function App() {
  return (
    <div className="menu-card">
      <h2>{menu.name}</h2>
      <p className="price">가격: {menu.price}원</p>
      <p
        className="badge"
        style={{
          color: menu.isNew ? "red" : "",
        }}
      >
        {menu.isNew ? "신메뉴" : "기존 메뉴"}
      </p>
      <input type="number" placeholder={`${menu.name} 수량`} />
    </div>
  );
}

export default App;
