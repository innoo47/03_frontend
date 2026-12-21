// null 병합 연산자
// 좌항의 피연산자가 null 또는 undefined인 경우 우항의 피연산자를 반환하고
// 그렇지 않으면 좌항의 피연산자를 반환한다.
// 변수에 기본 값을 설정할 때 유용하다.
const obj = null;
const test = obj ?? '기본값';
console.log(test);

// 단축 평가 활용 시 빈 문자열과 같은 Falsy 값을 false로 취급하는 문제가 있었다.
const val = '' || '기본 값';
console.log(val);
const val2 = '' ?? '기본 값';
console.log(val2);

// 0도 Falsy 값이므로 ||는 기본 값으로 바꾸지만, ??는 0을 그대로 둔다.
const count = 0 || 10;
console.log(count);
const count2 = 0 ?? 10;
console.log(count2);