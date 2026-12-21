// 문자열 값의 합계
// 입력 칸에서 받은 값은 숫자처럼 보여도 문자열이다.
const latte = '4500';     // 열무김치라떼
const smoothie = '5000';  // 우럭스무디
const shake = '6000';     // 생갈치쉐이크

// 아래 줄은 고치지 않는다.
console.log(`문자열 그대로 더하면: ${latte + smoothie + shake}`);

// TODO: 세 값을 숫자로 바꿔 더한 값을 total 변수에 담는다.
const total = Number(latte) + Number(smoothie) + Number(shake);

// TODO: 합계와 합계의 자료형을 기대 출력처럼 출력한다.
console.log(`숫자로 바꿔 더하면: ${total}`);
console.log(`합계의 자료형: ${typeof(total)}`);


