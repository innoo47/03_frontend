// JSON (JavaScript Object Notation)
// 서버와 데이터를 주고받거나 파일에 저장할 때 쓰는 글자 형식이다.
// 객체 리터럴과 비슷하지만 키와 문자열은 반드시 큰따옴표로 감싼다.

const menu = {
  menuCode: 1,
  menuName: "열무김치라떼",
  menuPrice: 4500,
  options: ["R", "L"],
  soldOut: false,
};

// JSON.stringify : 값을 JSON 문자열로 바꾼다. (직렬화)
console.log(typeof menu);
const json = JSON.stringify(menu);
console.log(json);
console.log(typeof json);

console.log(`==============================================`);

// 세 번째 인수로 들여쓰기 칸 수를 넘기면 읽기 좋게 줄을 나눈다.
console.log(JSON.stringify(menu, null, 2));
console.log("--------------------");

console.log(`==============================================`);

// JSON.parse : JSON 문자열을 다시 값으로 바꾼다. (역직렬화)
const parsed = JSON.parse(json);
console.log(parsed.menuName);
console.log(parsed.options[1]);
console.log(parsed === menu); // 내용은 같지만 새로 만든 객체이다.
console.log("--------------------");

console.log(`==============================================`);

// JSON에 담을 수 없는 값이 있다.
const order = {
  orderNo: 7,
  memo: undefined, // undefined인 프로퍼티는 빠진다.
  print() {
    console.log("출력");
  }, // 함수도 빠진다.
  orderedAt: new Date(Date.UTC(2026, 11, 23, 3, 0, 0)), // Date는 ISO 문자열이 된다.
};
const orderJson = JSON.stringify(order);
console.log(orderJson);

console.log(`==============================================`);

// 되돌려도 Date 객체가 아니라 문자열이다.
const restored = JSON.parse(orderJson);
console.log(typeof restored.orderedAt);
console.log("--------------------");

console.log(`==============================================`);

// JSON 형식이 아닌 문자열을 parse하면 오류가 난다.
// JSON.parse("{ menuName: '열무김치라떼' }");
// -> SyntaxError: Expected property name or '}' in JSON at position 2 (line 1 column 3)
