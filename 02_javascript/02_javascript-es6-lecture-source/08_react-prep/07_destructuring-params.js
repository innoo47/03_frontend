// 객체 하나로 값을 받고, 매개변수 자리에서 구조 분해하기
// 1. 매개변수 자리에서 꺼낼 프로퍼티 이름을 적고, 없을 때 쓸 기본값을 정한다.
function menuLabel({ menuName, menuPrice, soldOut = false }) {
    return `${menuName} ${menuPrice.toLocaleString()}원${soldOut ? ' (품절)' : ''}`;
}

// 2. 넘기는 쪽은 프로퍼티 순서를 신경 쓰지 않아도 된다.
console.log(menuLabel({ menuPrice: 4500, menuName: '열무김치라떼' }));
console.log(menuLabel({ menuName: '앙버터김치찜', menuPrice: 13000, soldOut: true }));

// 3. 이미 있는 객체에 값 하나를 바꾸거나 더해서 넘길 때는 스프레드를 쓴다.
const menu = { menuCode: 7, menuName: '민트미역국', menuPrice: 15000 };
console.log(menuLabel({ ...menu, soldOut: true }));

// 4. 나머지 프로퍼티를 한 객체로 모을 수도 있다.
const { menuCode, ...rest } = menu;
console.log(menuCode, rest);
