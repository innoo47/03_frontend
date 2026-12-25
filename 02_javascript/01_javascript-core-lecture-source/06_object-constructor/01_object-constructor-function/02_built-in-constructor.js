// 빌트인 생성자 함수
// 자바스크립트는 Object 말고도 String, Number, Boolean, Function, Array, Date, RegExp 같은 빌트인 생성자 함수를 제공한다.
const numbers = new Array(1, 2, 3);
const day = new Date(2026, 11, 21);     // 월은 0부터 센다. 11은 12월이다.
const pattern = new RegExp('java', 'i');
const add = new Function('a', 'b', 'return a + b');   // 문자열로 함수를 만들 수 있지만 쓰지 않는 것이 좋다.
console.log(numbers);
console.log(day.getFullYear(), day.getMonth() + 1, day.getDate());
console.log(pattern.test('JavaScript'));
console.log(add(1, 2));

// String, Number, Boolean을 new와 함께 호출하면 원시 값을 감싼 객체(래퍼 객체)가 만들어진다.
const nameObject = new String('홍길동');
console.log(typeof nameObject);
console.log(nameObject);

// new 없이 호출하면 객체가 아니라 원시 값을 돌려준다. 그래서 자료형을 바꿀 때 쓴다.
console.log(typeof String(123), String(123));
console.log(typeof Number('4500'), Number('4500'));
console.log(typeof Boolean(''), Boolean(''));
