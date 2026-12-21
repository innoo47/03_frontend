/* 03_string-method-more
ES2017 이후에 추가되어 자주 쓰는 문자열 메서드 */

// String.prototype.padStart : 정해진 길이가 될 때까지 문자열 앞을 채운다.
// 시각이나 주문 번호를 같은 자릿수로 보여 줄 때 쓴다.
const minute = 5;
console.log(String(minute).padStart(2, '0'));
console.log('7'.padStart(4, '0'));
console.log("--------------------------------");

// String.prototype.at : 인덱스로 문자를 꺼낸다. 음수를 넘기면 뒤에서부터 센다.
const str = "JavaScript";
console.log(str.at(0));
console.log(str.at(-1));
console.log(str[str.length - 1]);   // 이전 방식
console.log("--------------------------------");

// String.prototype.replaceAll : 찾은 문자열을 모두 바꾼다. replace는 첫 번째만 바꾼다.
const phone = '010-1234-5678';
console.log(phone.replace('-', ''));
console.log(phone.replaceAll('-', ''));
console.log("--------------------------------");

// 문자열은 바꿀 수 없는 원시 값이다. 메서드는 원래 문자열을 그대로 두고 새 문자열을 돌려준다.
const name = '홍길동';
const changed = name.replace('홍', '洪');
console.log(name);
console.log(changed);
console.log("--------------------------------");

// String.prototype.localeCompare : 지역 형식의 순서로 두 문자열을 비교한다.
// 앞이면 음수, 같으면 0, 뒤면 양수를 돌려주므로 sort의 비교 함수로 쓸 수 있다.
const names = ['유관순', '강감찬', '홍길동', '신사임당'];
console.log(names.sort((a, b) => a.localeCompare(b, 'ko')));
