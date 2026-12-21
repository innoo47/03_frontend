// 주문 번호 생성기
// createOrderNumber(prefix, start)는 호출할 때마다 다음 주문 번호를 돌려주는 함수를 돌려준다.
//  - 주문 번호 모양: 접두어-번호 (예: S-1001)
//  - start 를 넘기지 않으면 1001부터 시작한다.
//  - 생성기마다 번호를 따로 센다.
//  - 번호를 세는 변수는 함수 밖에서 읽거나 바꿀 수 없어야 한다.

// TODO: createOrderNumber 함수를 작성한다.
function createOrderNumber(prefix, start = 1001) {
    let next = start;
    return function() {
        const orderNumber = `${prefix} - ${next}`;
        next++;
        return orderNumber;
    };
}


// 아래 코드는 고치지 않는다.
const storeOrder = createOrderNumber('S');
const takeoutOrder = createOrderNumber('T');
const deliveryOrder = createOrderNumber('D', 5001);

console.log(`매장 주문: ${storeOrder()}`);
console.log(`매장 주문: ${storeOrder()}`);
console.log(`포장 주문: ${takeoutOrder()}`);
console.log(`배달 주문: ${deliveryOrder()}`);
console.log(`매장 주문: ${storeOrder()}`);
console.log(`포장 주문: ${takeoutOrder()}`);
console.log(`배달 주문: ${deliveryOrder()}`);
