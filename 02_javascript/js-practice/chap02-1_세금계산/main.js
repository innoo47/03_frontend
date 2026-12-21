// 세금을 더한 가격 구하기
// withTax 함수를 선언한다. (매개변수: 가격, 세율 / 세율을 넘기지 않으면 0.1)

// TODO: withTax 함수를 작성한다.
function withTax(price, taxRate = 0.1) {
    return price + (price * taxRate);
}


// 아래 코드는 고치지 않는다.
console.log(`열무김치라떼: ${withTax(4500)}원`);
console.log(`우럭스무디: ${withTax(5000)}원`);
console.log(`한우딸기국밥(세율 5%): ${withTax(20000, 0.05)}원`);
