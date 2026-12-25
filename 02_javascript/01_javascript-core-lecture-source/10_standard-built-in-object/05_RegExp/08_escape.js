/* 08_escape
. ? + * / 처럼 정규 표현식에서 특별한 뜻이 있는 문자를 글자 그대로 찾으려면 앞에 \를 붙인다. */

// .은 아무 문자 하나이므로 점이 없어도 통과한다.
console.log(/js$/.test('test.js'));
console.log(/js$/.test('testjs'));
// \.은 점 글자 하나이다.
console.log(/\.js$/.test('test.js'));
console.log(/\.js$/.test('testjs'));
console.log('----------------------------');

console.log(/1.5/.test('1x5'));
console.log(/1\.5/.test('1x5'));
console.log(/1\.5/.test('1.5'));
console.log('----------------------------');

// 정규 표현식 리터럴은 /로 감싸므로 패턴 안의 /도 \/로 적는다.
console.log(/^https?:\/\//.test('https://www.google.com'));
console.log(/^https?:\/\//.test('www.google.com'));
console.log('----------------------------');

// RegExp 생성자에 문자열로 넘길 때는 문자열 안에서 \를 한 번 더 적는다.
// 문자열 '\\.'은 글자 \ 와 . 두 개이다.
console.log(new RegExp('\\.js$').test('test.js'));
console.log(new RegExp('\\.js$').test('testjs'));
