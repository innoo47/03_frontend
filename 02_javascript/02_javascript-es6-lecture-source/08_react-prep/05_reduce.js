// reduce : 배열을 하나의 값(숫자, 객체 등)으로 줄인다.
const cart = [
    { menuName: '열무김치라떼', menuPrice: 4500, quantity: 2 },
    { menuName: '민트미역국', menuPrice: 15000, quantity: 1 },
    { menuName: '홍어마카롱', menuPrice: 9000, quantity: 3 }
];

// 1. 합계 : 누적 값(sum)에 이번 요소의 금액을 더해 다음 누적 값으로 넘긴다. 초기값은 0
const total = cart.reduce((sum, item) => sum + item.menuPrice * item.quantity, 0);
console.log(`합계 : ${total.toLocaleString()}원`);

// 2. 묶기 : 초기값을 빈 객체로 두고, 계산된 프로퍼티 이름으로 키를 만든다.
const menus = [
    { menuName: '열무김치라떼', categoryName: '커피' },
    { menuName: '우럭스무디', categoryName: '기타' },
    { menuName: '생갈치쉐이크', categoryName: '기타' }
];
const countByCategory = menus.reduce((counts, menu) => ({
    ...counts,
    [menu.categoryName]: (counts[menu.categoryName] ?? 0) + 1
}), {});
console.log(countByCategory);
