import { create } from 'zustand';

// create는 스토어를 만들고, 컴포넌트에서 부를 Hook을 돌려준다.
// 스토어에는 state(items)와 state를 바꾸는 함수(addItem, clear)를 함께 둔다.
export const useCartStore = create((set) => ({
  items: [],

  // set에 함수를 넘기면 지금 state를 받는다. 바꿀 속성만 새 값으로 돌려준다.
  addItem: (menu) =>
    set((state) => {
      const found = state.items.find((item) => item.menuCode === menu.menuCode);
      if (found) {
        return {
          items: state.items.map((item) =>
            item.menuCode === menu.menuCode ? { ...item, amount: item.amount + 1 } : item,
          ),
        };
      }
      return { items: [...state.items, { ...menu, amount: 1 }] };
    }),

  clear: () => set({ items: [] }),
}));
