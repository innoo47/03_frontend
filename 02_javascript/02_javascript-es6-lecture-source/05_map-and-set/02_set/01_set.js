// Set
// 이전 방식 : 중복을 없애려면 배열에 이미 있는지 하나씩 확인했다.
const names = ['홍길동', '유관순', '홍길동', '강감찬', '유관순'];
const unique = [];
for (const name of names) {
    if (!unique.includes(name)) unique.push(name);
}
console.log(unique);
console.log('--------------------');

// Set(ES2015) : 중복 없는 값의 모음이다. 같은 값을 다시 넣으면 무시한다.
const nameSet = new Set(names);
console.log(nameSet);
console.log(nameSet.size);

nameSet.add('이순신');
nameSet.add('홍길동');          // 이미 있으므로 무시한다.
console.log(nameSet.has('이순신'));
nameSet.delete('강감찬');
console.log(nameSet);

// for...of로 값을 차례로 꺼낸다. Set에는 인덱스가 없다.
for (const name of nameSet) {
    console.log(name);
}

// 배열의 중복을 없애는 가장 짧은 방법 : Set으로 만든 뒤 스프레드로 다시 배열로 바꾼다.
console.log([...new Set(names)]);
