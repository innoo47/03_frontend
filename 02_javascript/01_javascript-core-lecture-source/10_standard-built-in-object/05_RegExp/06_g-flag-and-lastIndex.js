/* 06_g-flag-and-lastIndex
g 플래그가 붙은 정규 표현식은 lastIndex 프로퍼티에 다음 검색을 시작할 위치를 기억한다.
그래서 같은 정규 표현식으로 test를 여러 번 부르면 결과가 번갈아 바뀔 수 있다. */

const hasSpecial = /[^A-Za-z0-9]/g;   // g 플래그가 붙어 있다.

console.log(hasSpecial.test('hello#world'), hasSpecial.lastIndex);
console.log(hasSpecial.test('hello#world'), hasSpecial.lastIndex);   // 같은 문자열인데 false가 나온다.
console.log(hasSpecial.test('hello#world'), hasSpecial.lastIndex);
console.log('----------------------------');

// 있는지 없는지만 검사할 때는 g 플래그를 붙이지 않는다. lastIndex는 늘 0이다.
const hasSpecial2 = /[^A-Za-z0-9]/;
console.log(hasSpecial2.test('hello#world'), hasSpecial2.lastIndex);
console.log(hasSpecial2.test('hello#world'), hasSpecial2.lastIndex);
console.log('----------------------------');

// g 플래그를 붙인 정규 표현식으로 exec를 되풀이하면 일치하는 곳을 앞에서부터 하나씩 찾는다.
// 더 찾을 것이 없으면 null을 돌려주고 lastIndex는 0으로 돌아간다.
const target = 'Java JavaScript';
const va = /va/g;
let result = va.exec(target);
while (result !== null) {
    console.log(result[0], result.index, va.lastIndex);
    result = va.exec(target);
}
console.log('----------------------------');

// String.prototype.matchAll : 일치한 결과를 차례로 하나씩 꺼내 준다. (g 플래그가 있어야 한다)
for (const match of target.matchAll(/va/g)) {
    console.log(match[0], match.index);
}
