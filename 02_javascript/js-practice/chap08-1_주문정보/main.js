// 주문 정보 구조 분해
// 아래 order 객체는 고치지 않는다.
const order = {
    orderNo: 1024,
    customer: { name: '홍길동', phone: '010-1234-5678' },
    items: ['열무김치라떼', '홍어마카롱', '정어리빙수'],
    total: 23500
};

// TODO 1: 객체 구조 분해로 order에서 orderNo와 total을 꺼낸다.
const { orderNo, total } = order;

// TODO 2: 중첩 구조 분해로 customer 안의 name을 customerName이라는 이름으로 꺼낸다.
const {customer : {name: customerName}} = order;

// TODO 3: 배열 구조 분해로 items의 첫 번째 메뉴는 first, 나머지 메뉴는 배열 others로 꺼낸다.
const [first, ...others] = order.items;

// TODO 4: printReceipt의 매개변수를 구조 분해로 바꾼다.
//         name, total, memo를 받고, memo를 넘기지 않으면 '요청 사항 없음'을 쓴다.
function printReceipt(name, total, memo = `요청 사항 없음`) {
    console.log(`${name}님 ${total}원 (${memo})`);
}

// 아래 코드는 고치지 않는다.
console.log(`주문 번호: ${orderNo}`);
console.log(`주문자: ${customerName}`);
console.log(`첫 메뉴: ${first}`);
console.log(`나머지 메뉴: ${others.join(', ')}`);
printReceipt({ name: customerName, total });
printReceipt({ name: customerName, total, memo: '얼음 적게' });
