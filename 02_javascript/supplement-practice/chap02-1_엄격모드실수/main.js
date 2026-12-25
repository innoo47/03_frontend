'use strict';
// 엄격 모드가 찾아 준 실수 고치기
// 맨 위에 'use strict'를 켜자 이 파일에서 오류가 나기 시작했다.
// 실행해서 오류 문구를 읽고, 실수를 하나씩 고친 뒤 다시 실행한다.
// 'use strict' 줄과 파일 아래쪽의 출력 코드는 고치지 않는다.

const shop = {
    owner: '장영실',
    orders: [
        { name: '열무김치라떼', price: 4500, quantity: 2 },
        { name: '홍어마카롱', price: 9000, quantity: 1 },
        { name: '돌미나리백설기', price: 5000, quantity: 3 },
    ],
};

// TODO: 아래 세 함수에서 엄격 모드가 알려 주는 실수를 고친다.
function printOwner() {
    console.log(`주인: ${this.owner}`);
}

function sumOrders(orders) {
    total = 0;
    for (const order of orders) {
        total += order.price * order.quantity;
    }
    return total;
}

function formatLine(label, label) {
    return `${label}: ${amount.toLocaleString('ko-KR')}원`;
}

// 아래 코드는 고치지 않는다.
printOwner();
console.log(formatLine('합계', sumOrders(shop.orders)));
console.log(formatLine('홍어마카롱', 9000));
console.log(typeof globalThis.total);
