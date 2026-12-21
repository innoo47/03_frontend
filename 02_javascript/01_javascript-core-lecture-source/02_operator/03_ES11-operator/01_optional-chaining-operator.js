// 옵셔널 체이닝 연산자 (ES11-2020에서 추가)
// 좌항의 피연산자가 null 또는 undefined인 경우 undefined를 반환하고
// 그렇지 않으면 우항의 프로퍼티 참조를 이어간다.
const obj = null;
const val = obj?.value;
console.log(val);

// 단축 평가를 이용하면 빈 문자열과 같은 Falsy 값을 false로 취급하는 문제가 있었다.
const str = '';
const len = str && str.length;
console.log(len);
const len2 = str?.length;
console.log(len2);
// 객체 안의 객체를 읽을 때는 ?. 를 이어 쓴다. 중간 값이 없으면 그 자리에서 undefined 가 된다.
const order = { customer: { name: '홍길동' } };
console.log(order?.customer?.name);
console.log(order?.delivery?.address);

// 프로퍼티에 함수가 들어 있을 때만 호출하려면 ?.() 를 쓴다.
// console.log 는 함수이므로 호출되고, console.print 는 없으므로 호출하지 않고 undefined 가 된다.
// ?. 없이 console.print('…') 를 호출하면 TypeError 가 난다.
console.log?.('console.log 는 호출된다');
const result = console.print?.('출력되지 않는다');
console.log(result);
