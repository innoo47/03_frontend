// 포인트 합계 고치기
// 결제 금액의 0.7%를 포인트로 적립하고, 소수 첫째 자리까지 보여 준다.
// 지금 코드를 실행하면 합계가 이상하게 나온다.

// toFixed, Number

const payments = [4500, 12800, 6300];
const RATE = 0.007;

// TODO: 합계가 숫자로 계산되고, 소수 첫째 자리까지 출력되도록 고친다.
let total = 0;
for (const payment of payments) {
    const point = (payment * RATE).toFixed(1);
    console.log(`${payment}원 → ${point}점`);
    total += Number(point);
}
console.log(`합계 ${total.toFixed(1)}점`);
