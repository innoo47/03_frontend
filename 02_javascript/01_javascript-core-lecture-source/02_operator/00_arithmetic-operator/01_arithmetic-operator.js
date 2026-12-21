// 산술, 대입, 증감, 삼항 연산자
// 쓰는 방법은 Java와 같다. 결과가 Java와 다른 곳만 주석으로 적었다.

// 산술 연산자
console.log(7 + 2);
console.log(7 - 2);
console.log(7 * 2);
console.log(7 / 2);     // 정수끼리 나누어도 소수점 아래가 남는다. (Java의 int 나눗셈은 3)
console.log(7 % 2);
console.log(2 ** 3);    // 거듭제곱 연산자
console.log(10 / 0);    // 0으로 나누어도 오류가 나지 않고 Infinity가 된다.
console.log('');


// 대입 연산자와 증감 연산자
let count = 10;
count += 5;
console.log(count);
count++;
console.log(count);
console.log('');

// 삼항 연산자
const age = 20;
const type = age >= 19 ? '성인' : '청소년';
console.log(type);
