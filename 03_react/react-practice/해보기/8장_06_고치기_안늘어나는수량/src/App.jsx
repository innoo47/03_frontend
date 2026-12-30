import { create } from 'zustand';

const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
];

const useCartStore = create((set) => ({
  items: [],
  addItem: (menu) =>
    set((state) => {
      const found = state.items.find((item) => item.menuCode === menu.menuCode);
      if (found) {
        found.amount += 1;
        return { items: state.items };
      }
      return { items: [...state.items, { ...menu, amount: 1 }] };
    }),
}));

function CartCount() {
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.amount, 0);
  return <p className="count">장바구니 {count}개</p>;
}

function MenuList() {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <section>
      {menus.map((menu) => (
        <button key={menu.menuCode} className={`add-${menu.menuCode}`} onClick={() => addItem(menu)}>
          {menu.menuName} 담기
        </button>
      ))}
    </section>
  );
}

function CartSummary() {
  const items = useCartStore((state) => state.items);
  return (
    <ul className="cart">
      {items.map((item) => (
        <li key={item.menuCode}>
          {item.menuName} × {item.amount}
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <>
      <h1>장바구니</h1>
      <CartCount />
      <MenuList />
      <CartSummary />
    </>
  );
}

export default App;
