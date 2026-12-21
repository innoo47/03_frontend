// 기본으로 내보낸 값과 이름 붙여 내보낸 값을 한 줄에 함께 가져올 수 있다.
import formatPrice, { TAX_RATE, withTax } from './price.mjs';
// 가져온 이름이 겹치면 as로 다른 이름을 붙인다.
import { withTax as addTax } from './price.mjs';
// 모듈 전체를 객체 하나로 가져올 수도 있다.
import * as price from './price.mjs';

console.log(TAX_RATE);
console.log(formatPrice(withTax(4500)));
console.log(formatPrice(addTax(20000)));
console.log(Object.keys(price));

// 내보내지 않은 함수는 가져올 수 없다.
// import { addComma } from './price.mjs';
// -> SyntaxError: The requested module './price.mjs' does not provide an export named 'addComma'

// 모듈은 자동으로 엄격 모드이다. 선언하지 않은 변수에 값을 넣으면 오류가 난다.
// total = 100; -> ReferenceError: total is not defined
