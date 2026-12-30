import { menus } from './menus.js';

function App() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
      {/* TODO: 화면 폭에 따라 한 줄에 놓이는 카드 수를 바꾼다. */}
      <ul className="mt-4 grid gap-4">
        {menus.map((menu) => (
          <li key={menu.menuCode} className="rounded-lg border border-gray-200 p-4">
            <h2 className="font-bold">{menu.menuName}</h2>
            <p className="text-gray-600">{menu.menuPrice.toLocaleString()}원</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
