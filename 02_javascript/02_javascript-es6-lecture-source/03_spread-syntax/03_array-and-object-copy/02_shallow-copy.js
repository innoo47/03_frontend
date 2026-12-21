// 얕은 복사와 깊은 복사
// 스프레드 문법은 한 단계만 복사한다. (얕은 복사)
// 프로퍼티 값이 객체나 배열이면 그 값은 복사하지 않고 원본과 같은 것을 함께 가리킨다.
const order = {
    orderNo: 1,
    customer: '홍길동',
    items: ['열무김치라떼', '우럭스무디']
};

const copy = { ...order };
copy.customer = '유관순';             // 한 단계 프로퍼티는 따로 바뀐다.
copy.items.push('홍어마카롱');         // 안쪽 배열은 원본과 함께 쓰므로 원본도 바뀐다.
console.log(order);
console.log(copy);
console.log(order.items === copy.items);
console.log('--------------------');

// structuredClone : 안쪽 객체와 배열까지 모두 새로 만든다. (깊은 복사)
const order2 = {
    orderNo: 2,
    customer: '강감찬',
    items: ['생갈치쉐이크']
};

const deepCopy = structuredClone(order2);
deepCopy.items.push('정어리빙수');
console.log(order2);
console.log(deepCopy);
console.log(order2.items === deepCopy.items);
// 함수가 들어 있는 객체는 복사할 수 없다.
// structuredClone({ run() {} }); -> DataCloneError: run() {} could not be cloned.
