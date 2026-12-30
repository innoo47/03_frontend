const menus = ['생마늘샐러드', '민트미역국', '한우딸기국밥', '홍어마카롱', '정어리빙수'];

function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
      {/* 1. ul을 한 줄에 세 칸인 Grid로 만들고, 칸 사이 간격을 16px로 한다. */}
      <ul className="mt-4">
        {/* 2. 추천 메뉴 li가 두 칸을 차지하게 한다. */}
        <li className="recommended rounded-lg bg-orange-100 p-4 font-bold">추천: 붕어빵초밥</li>
        {menus.map((menu) => (
          <li key={menu} className="rounded-lg border p-4">
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
