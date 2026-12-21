// 주문 정보 기본값
// 주문서에서 받은 값이다. 손님이 고르지 않은 칸은 null 또는 undefined이다.
const quantity = 0;            // 손님이 수량을 0으로 바꿨다.
const request = '';            // 요청 사항 칸을 비워 두었다.
const couponAmount = null;     // 쿠폰을 고르지 않았다.
const pickupTime = undefined;  // 픽업 시간을 고르지 않았다.

// TODO: 규칙에 맞는 연산자로 기본값을 정해 기대 출력처럼 다섯 줄을 출력한다.
//  - 수량: 값이 없을 때만 1을 쓴다. 0은 그대로 쓴다.
//  - 수량을 다른 연산자로 처리하면 어떻게 되는지도 한 줄 출력한다.
//  - 요청 사항: 빈 문자열도 「요청 없음」으로 바꾼다.
//  - 쿠폰 할인: 값이 없으면 0을 쓴다.
//  - 픽업 시간: 값이 없으면 「바로」를 쓴다.

console.log(`수량(??): ${quantity ?? 1}개`);
console.log(`수량(||): ${quantity || 1}개`);
console.log(`요청 사항: ${request || '요청없음'}`);
console.log(`쿠폰 할인: ${couponAmount ?? 0}원`);
console.log(`픽업 시간: ${pickupTime ?? '바로'}`);

