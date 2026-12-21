// Map
// 이전 방식 : 객체를 사전처럼 써서 키별로 값을 모았다.
const countObj = {};
const categories = ['커피', '기타', '커피', '한식'];
for (const category of categories) {
    countObj[category] = (countObj[category] ?? 0) + 1;
}
console.log(countObj);

// 객체의 키는 문자열이다. 숫자 키를 넣어도 문자열로 바뀐다.
const priceByCode = {};
priceByCode[1] = 4500;
console.log(Object.keys(priceByCode));      // [ '1' ]
// 개수는 Object.keys(...).length로 따로 세야 한다.
console.log(Object.keys(countObj).length);
console.log('--------------------');

// Map(ES2015) : 키와 값의 쌍을 모아 두는 전용 자료구조이다.
// 어떤 값이든 키로 쓸 수 있고, 넣은 순서를 지킨다.
const countMap = new Map();
for (const category of categories) {
    countMap.set(category, (countMap.get(category) ?? 0) + 1);
}
console.log(countMap);
console.log(countMap.get('커피'));          // 키로 값 꺼내기
console.log(countMap.get('쥬스'));          // 없는 키는 undefined
console.log(countMap.has('한식'));          // 키가 있는지 확인
console.log(countMap.size);                 // 쌍의 개수

countMap.delete('기타');
console.log(countMap);

// 숫자 키는 숫자 그대로 남는다.
const priceMap = new Map([[1, 4500], [2, 5000]]);
console.log(priceMap.get(1), priceMap.get('1'));
console.log('--------------------');

// for...of로 [키, 값] 쌍을 차례로 꺼낸다.
for (const [category, count] of countMap) {
    console.log(`${category}: ${count}개`);
}
// 배열로 바꾸려면 스프레드 문법을 쓴다.
console.log([...countMap.keys()]);
console.log([...countMap.values()]);
