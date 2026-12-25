// 원본을 바꾸지 않고 새 배열·새 객체 만들기
const cart = [
    { menuCode: 1, menuName: '열무김치라떼', quantity: 1 },
    { menuCode: 7, menuName: '민트미역국', quantity: 2 }
];

// 1. 추가 : 스프레드로 기존 요소를 펼치고 새 요소를 뒤에 붙인다. (push 대신)
const added = [...cart, { menuCode: 9, menuName: '홍어마카롱', quantity: 1 }];

// 2. 삭제 : 지울 요소만 빼고 고른다. (splice 대신)
const removed = cart.filter((item) => item.menuCode !== 1);

// 3. 수정 : 바꿀 요소만 새 객체로 만들고, 나머지는 그대로 둔다.
const changed = cart.map((item) =>
    item.menuCode === 7 ? { ...item, quantity: item.quantity + 1 } : item
);

console.log(added.length, removed.length, changed[1].quantity);
console.log(`원본 : ${cart.length}개, 민트미역국 ${cart[1].quantity}개`);

// 4. 새로 만든 것과 그대로 둔 것은 === 로 구분된다.
console.log(changed === cart);         // 배열은 새로 만들었다.
console.log(changed[0] === cart[0]);   // 바꾸지 않은 요소는 같은 객체이다.
console.log(changed[1] === cart[1]);   // 바꾼 요소는 새 객체이다.

// 5. 안쪽 객체를 바꿀 때는 바꾸는 길에 있는 객체를 모두 새로 만든다.
const user = { name: '홍길동', address: { city: '서울', zip: '04524' } };
const moved = { ...user, address: { ...user.address, city: '부산' } };
console.log(user.address.city, moved.address.city);
