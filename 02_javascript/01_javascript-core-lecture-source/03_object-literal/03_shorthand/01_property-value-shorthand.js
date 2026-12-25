// 프로퍼티 값 단축 구문
const id = 'p-0001';
const price = 30000;

const product = {
    id : id,
    price : price
};

console.log('ES6 이전 ====>', product);

// ES6부터 프로퍼티 값으로 변수를 사용하는 경우 변수명과 프로퍼티 키가 동일할 때 생략할 수 있다.
const product2 = { id, price };
console.log('ES6 이후 ====>', product2);



