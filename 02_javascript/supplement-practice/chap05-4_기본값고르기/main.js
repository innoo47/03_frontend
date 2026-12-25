// 주문 기본값 고르기
function makeOrderSummary(order) {
    // TODO: 기본값 규칙에 맞게 고친다.
    const quantity = order.quantity || 1;
    const discountRate = order.discountRate || 10;
    const point = order.point || 0;
    const request = order.request || '요청 사항 없음';
    // TODO: customer 가 있으면 그 이름, 없으면 '비회원'
    const customerName = '확인 필요';

    return `${order.menuName} ${quantity}개, 할인 ${discountRate}%, 적립 ${point}점, ${request}, 주문자 ${customerName}`;
}

// 아래 코드는 고치지 않는다.
console.log(makeOrderSummary({ menuName: '열무김치라떼', quantity: 2, discountRate: 0, point: 0, request: '', customer: { name: '홍길동' } }));
console.log(makeOrderSummary({ menuName: '민트미역국' }));
console.log(makeOrderSummary({ menuName: '홍어마카롱', discountRate: 5, point: 300, request: '포장해 주세요', customer: null }));
