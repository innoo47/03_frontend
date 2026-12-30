function Greeting({ name }, menu = '열무김치라떼') {
  return (
    <p className="greeting">
      {name}님, 오늘의 추천 메뉴는 {menu}입니다.
    </p>
  );
}

function App() {
  return (
    <div>
      <h1>주문 화면</h1>
      <Greeting name="홍길동" />
      <Greeting name="신사임당" menu="우럭스무디" />
    </div>
  );
}

export default App;
