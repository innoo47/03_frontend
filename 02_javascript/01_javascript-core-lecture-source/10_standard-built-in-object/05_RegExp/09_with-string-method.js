/* 09_with-string-method
문자열 메서드 replace, replaceAll, search, split에 정규 표현식을 넘겨 쓴다. */

const phone = '010-1234-5678';

// String.prototype.replace : 문자열을 넘기면 처음 하나만 바꾼다.
console.log(phone.replace('-', ''));
// g 플래그가 붙은 정규 표현식을 넘기면 일치하는 것을 모두 바꾼다.
console.log(phone.replace(/-/g, ''));
// \D(숫자가 아닌 문자)를 모두 지우면 괄호·공백·점이 섞여 있어도 숫자만 남는다.
console.log('(010) 1234.5678'.replace(/\D/g, ''));
// 끝의 숫자 네 개를 가린다.
console.log(phone.replace(/\d{4}$/, '****'));
console.log('----------------------------');

// String.prototype.replaceAll : 정규 표현식을 넘길 때는 g 플래그가 꼭 있어야 한다.
console.log(phone.replaceAll(/-/g, ''));
// 오류 이름과 문구를 출력하려고 try/catch로 감쌌다. (try/catch는 「비동기와 fetch」 1장에서 다룬다)
try {
    phone.replaceAll(/-/, '');
} catch (e) {
    console.log(`${e.name}: ${e.message}`);
}
console.log('----------------------------');

// String.prototype.search : 처음 일치한 위치를 돌려준다. 없으면 -1이다.
console.log('열무김치라떼 4500원'.search(/\d/));
console.log('열무김치라떼'.search(/\d/));
console.log('----------------------------');

// String.prototype.split : 구분자가 여러 가지이거나 공백 개수가 들쭉날쭉할 때 정규 표현식으로 나눈다.
// \s는 공백·탭·줄바꿈 같은 공백 문자 하나이다.
const categories = '한식, 중식,일식   퓨전';
console.log(categories.split(','));
console.log(categories.split(/[,\s]+/));
