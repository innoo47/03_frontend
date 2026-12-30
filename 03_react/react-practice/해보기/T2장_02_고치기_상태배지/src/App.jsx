const menus = [
  { menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuName: '앙버터김치찜', orderableStatus: 'N' },
  { menuName: '흑마늘아메리카노', orderableStatus: 'Y' },
];

function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">주문 가능 여부</h1>
      <ul className="mt-4 space-y-2">
        {menus.map((menu) => {
          const color = menu.orderableStatus === 'Y' ? 'emerald' : 'rose';
          return (
            <li key={menu.menuName} className="flex items-center gap-3">
              {menu.menuName}
              <span className={`badge rounded-full px-3 py-1 text-sm bg-${color}-100 text-${color}-700`}>
                {menu.orderableStatus === 'Y' ? '주문 가능' : '주문 불가'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
