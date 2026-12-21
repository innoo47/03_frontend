// 할인 함수를 만드는 함수
// makeDiscount(rate)는 할인율을 받아 "가격을 받아 할인된 가격을 돌려주는 함수"를 돌려준다.


// TODO: makeDiscount 함수를 작성한다.
function makeDiscount(rate) {
    return price => price - (price * rate);
}

// TODO: makeDiscount로 10% 할인 함수, 30% 할인 함수, 반값 함수를 만든다.
const tenPercent = makeDiscount(0.1);
const thirtyPercent = makeDiscount(0.3);
const half = makeDiscount(0.5);

// TODO: 세 함수에 4500을 넣어 아래 기대 출력을 만든다.
console.log(`10% 할인: ${tenPercent(4500)}원`);
console.log(`30% 할인: ${thirtyPercent(4500)}원`);
console.log(`반값 할인: ${half(4500)}원`);