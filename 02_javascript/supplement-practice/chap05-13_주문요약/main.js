// 주문 요약 만들기
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000 },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000 }
];
const orders = [
    { orderNo: 1001, customer: { name: '홍길동' }, status: 'DONE', coupon: 1000,
      items: [{ menuCode: 1, quantity: 2 }, { menuCode: 7, quantity: 1 }] },
    { orderNo: 1002, customer: null, status: 'WAIT', coupon: null,
      items: [{ menuCode: 9, quantity: 1 }] },
    { orderNo: 1003, customer: { name: '신사임당' }, status: 'CANCEL', coupon: 0,
      items: [{ menuCode: 1, quantity: 1 }, { menuCode: 2, quantity: 2 }, { menuCode: 9, quantity: 1 }] },
    { orderNo: 1004, customer: { name: '강감찬' }, status: 'DONE', coupon: null,
      items: [{ menuCode: 1, quantity: 3 }] }
];
const STATUS_TEXT = { DONE: '완료', WAIT: '대기', CANCEL: '취소' };

// 메뉴 번호로 메뉴를 찾는다.
const findMenu = (menuCode) => menus.find((menu) => menu.menuCode === menuCode);

// TODO: 주문 금액: 항목마다 가격 x 수량을 더하고 쿠폰 금액을 뺀다. 쿠폰이 없으면 0원으로 본다.
function getOrderAmount(order) {
    return 0;
}

// TODO: 요약 한 줄: #주문번호 주문자 | 대표 메뉴 | 금액 | 상태
//   주문자가 없으면 '비회원', 항목이 둘 이상이면 '첫 메뉴 외 N개'
function toSummaryLine(order) {
    return '';
}

// TODO: 완료 주문 금액의 합계
function getDoneSales(orders) {
    return 0;
}

// TODO: 취소가 아닌 주문에서 메뉴 이름별 수량을 모은 뒤, 가장 많은 [이름, 수량]을 돌려준다.
function getBestMenu(orders) {
    return ['', 0];
}

// 아래 코드는 고치지 않는다.
orders.forEach((order) => console.log(toSummaryLine(order)));
console.log(`완료 매출: ${getDoneSales(orders).toLocaleString()}원`);
console.log(`대기 주문: ${orders.filter((order) => order.status === 'WAIT').length}건`);
const [bestName, bestQuantity] = getBestMenu(orders);
console.log(`가장 많이 팔린 메뉴: ${bestName} ${bestQuantity}개`);
