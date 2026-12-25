// 장바구니 계산
const categories = [
    { categoryCode: 4, categoryName: '한식' },
    { categoryCode: 8, categoryName: '커피' },
    { categoryCode: 10, categoryName: '기타' },
    { categoryCode: 12, categoryName: '서양' }
];
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8 },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, categoryCode: 10 },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, categoryCode: 4 },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, categoryCode: 12 }
];
const cart = [
    { menuCode: 1, quantity: 2 },
    { menuCode: 7, quantity: 1 },
    { menuCode: 9, quantity: 3 },
    { menuCode: 2, quantity: 1 }
];

// TODO: 장바구니 항목마다 메뉴 정보를 찾아 붙인 새 배열을 만든다.
//   항목 모양: { menuName, quantity, amount(가격 x 수량), categoryName }
const lines = [];

// TODO: reduce 로 총 수량과 합계 금액을 구한다.
const totalQuantity = 0;
const totalAmount = 0;

// TODO: reduce 로 분류 이름별 금액 합계 객체를 만든다. 예: { 커피: 9000, ... }
const amountByCategory = {};

// 아래 코드는 고치지 않는다.
lines.forEach((line) => {
    console.log(`${line.menuName} x ${line.quantity} = ${line.amount.toLocaleString()}원`);
});
console.log(`총 ${totalQuantity}개, 합계 ${totalAmount.toLocaleString()}원`);
console.log(Object.entries(amountByCategory).map(([name, amount]) => `${name} ${amount.toLocaleString()}원`).join(', '));
