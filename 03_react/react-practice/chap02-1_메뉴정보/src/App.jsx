import "./App.css";

const menu = {
  menuName: "열무김치라떼",
  menuPrice: 4500,
  orderableStatus: "Y",
};

function App() {
  // TODO: menu 객체의 값으로 메뉴 카드를 그린다.
  return (
    <div className="menu-card">
      <h1>{menu.menuName}</h1>
      <p className="price">가격: {menu.menuPrice.toLocaleString()}원</p>
      <p className="status">
        {menu.orderableStatus === "Y" ? "주문 가능" : "주문 불가"}
      </p>
    </div>
  );
}

export default App;
