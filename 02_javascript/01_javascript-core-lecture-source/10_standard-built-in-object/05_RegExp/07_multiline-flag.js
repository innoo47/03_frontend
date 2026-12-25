/* 07_multiline-flag
m(multiline) 플래그를 붙이면 ^와 $가 문자열 전체가 아니라 줄마다 처음과 끝을 가리킨다. */

const order = '열무김치라떼 2잔\n흑마늘아메리카노 1잔\n열무김치라떼 1잔';
console.log(order);
console.log('----------------------------');

console.log(order.match(/^열무김치라떼/g));    // 문자열 전체의 맨 앞만 본다.
console.log(order.match(/^열무김치라떼/gm));   // 줄마다 맨 앞을 본다.
console.log(order.match(/\d잔$/g));            // 문자열 전체의 맨 끝만 본다.
console.log(order.match(/\d잔$/gm));           // 줄마다 맨 끝을 본다.
console.log('----------------------------');

// .은 줄바꿈 문자와 일치하지 않는다.
console.log(/2잔.흑마늘/.test(order));
// \n으로 줄바꿈 문자를 직접 적을 수 있다.
console.log(/2잔\n흑마늘/.test(order));
