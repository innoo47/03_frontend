// 객체 스프레드로 일부 값만 바꾼 사본 만들기
const menu = { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' };

// 이전 방식 : 원본을 그대로 두고 가격만 바꾼 객체가 필요하면 프로퍼티를 하나씩 옮겨 적었다.
// 프로퍼티가 늘어나면 옮겨 적을 줄도 늘어나고, 하나를 빠뜨리기 쉽다.
const oldWay = {
    menuCode: menu.menuCode,
    menuName: menu.menuName,
    menuPrice: 5000,
    orderableStatus: menu.orderableStatus
};
console.log(oldWay.menuPrice);

// 스프레드 뒤에 같은 키를 적으면 뒤에 적은 값이 앞의 값을 덮어쓴다.
const updated = { ...menu, menuPrice: 5000 };
console.log(menu);
console.log(updated);

// 두 객체를 합칠 때도 뒤에 오는 객체의 값이 남는다.
const defaults = { quantity: 1, size: 'R', ice: true };
const choice = { size: 'L' };
console.log({ ...defaults, ...choice });

// 배열도 스프레드로 새 배열을 만들어 원본을 지킨다.
const prices = [4500, 5000, 6000];
const added = [...prices, 7000];
console.log(prices);
console.log(added);
