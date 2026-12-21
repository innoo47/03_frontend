// 계산 방법을 함수로 넘기기
// 1. 아래 세 함수 표현식을 화살표 함수로 바꾼다. (이름은 그대로 둔다)
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

// 2. calculate 함수를 작성한다.
//    매개변수: 두 수 a, b와 계산 함수 operator, 계산 기호 symbol
//    출력 형식: "10 + 5 = 15"
// TODO: calculate 함수를 작성한다.
const calculate = (a, b, operator, symbol) => `${a} ${symbol} ${b} = ${operator(a, b, symbol)}`;

// 3. calculate를 세 번 불러 아래 기대 출력을 만든다.
// TODO: calculate를 호출한다.
console.log(calculate(10, 5, add, '+'));
console.log(calculate(10, 5, subtract, '-'));
console.log(calculate(10, 5, multiply, '*'));