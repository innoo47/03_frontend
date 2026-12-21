// 숫자 추출과 금액 표시
// 주문 기록의 금액이 여러 형식의 문자열로 저장되어 있다.
// 1. toNumbers(list)는 금액 문자열 배열을 숫자 배열로 바꿔 돌려준다.
//    - 뒤에 단위(원, KRW)가 붙은 값이 있다.
//    - 맨 앞에 화폐 기호(₩)가 붙은 값이 있다.
//    - 부호(+, -)가 붙은 값이 있다.
// 2. formatPrice(number)는 숫자를 반올림해 "12,000원" 형식의 문자열로 돌려준다.

// TODO: toNumbers 함수를 작성한다.

// TODO: formatPrice 함수를 작성한다.


// 아래 코드는 고치지 않는다.
const records = ['4500원', '₩5000', '+6000', '7000KRW', '₩9000', '-2000원'];
const numbers = toNumbers(records);
console.log(numbers);

const total = numbers.reduce((sum, n) => sum + n, 0);
console.log(`합계: ${formatPrice(total)}`);
console.log(`평균: ${formatPrice(total / numbers.length)}`);
