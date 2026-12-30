// reducer: 지금 state와 action을 받아 다음 state를 돌려주는 함수다.
// state를 직접 고치지 않고 새 배열을 만들어 돌려준다.
export function cartReducer(cart, action) {
  switch (action.type) {
    case 'added': {
      const found = cart.find((item) => item.menuCode === action.menu.menuCode);
      if (found) {
        return cart.map((item) =>
          item.menuCode === action.menu.menuCode ? { ...item, amount: item.amount + 1 } : item,
        );
      }
      return [...cart, { ...action.menu, amount: 1 }];
    }
    case 'removed':
      return cart.filter((item) => item.menuCode !== action.menuCode);
    case 'cleared':
      return [];
    default:
      throw new Error('모르는 action입니다: ' + action.type);
  }
}
