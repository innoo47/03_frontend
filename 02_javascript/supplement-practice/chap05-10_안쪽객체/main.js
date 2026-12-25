// 안쪽 객체 바꾸기
// TODO: 두 함수는 스프레드로 order 를 복사했는데도 원본이 바뀐다.
//       바뀐 곳까지 가는 길의 객체·배열만 새로 만들도록 고친다.

// 주문자 주소의 도시를 바꾼다.
function changeCity(order, city) {
    const next = { ...order };
    next.customer.address.city = city;
    return next;
}

// index 번째 주문 항목의 수량을 바꾼다.
function changeItemQuantity(order, index, quantity) {
    const next = { ...order };
    next.items[index].quantity = quantity;
    return next;
}

// 아래 코드는 고치지 않는다.
const order = {
    orderNo: 1001,
    customer: { name: '홍길동', address: { city: '서울', detail: '종로구 1' } },
    items: [{ menuName: '열무김치라떼', quantity: 1 }, { menuName: '민트미역국', quantity: 2 }]
};
const moved = changeCity(order, '부산');
const more = changeItemQuantity(moved, 0, 3);
console.log(`원본: ${order.customer.address.city}, ${order.items[0].menuName} ${order.items[0].quantity}개`);
console.log(`도시 변경: ${moved.customer.address.city}, ${moved.items[0].menuName} ${moved.items[0].quantity}개`);
console.log(`수량 변경: ${more.customer.address.city}, ${more.items[0].menuName} ${more.items[0].quantity}개`);
console.log(`도시 변경 - customer 를 새로 만들었나: ${moved.customer !== order.customer}`);
console.log(`도시 변경 - items 는 그대로인가: ${moved.items === order.items}`);
console.log(`수량 변경 - customer 는 그대로인가: ${more.customer === moved.customer}`);
console.log(`수량 변경 - 두 번째 항목은 그대로인가: ${more.items[1] === moved.items[1]}`);
