// map : 배열의 요소마다 함수를 실행하고, 그 결과로 같은 길이의 새 배열을 만든다.
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, orderableStatus: 'Y' }
];

// 1. 메뉴 객체 배열 → 이름 배열
const names = menus.map((menu) => menu.menuName);
console.log(names);

// 2. 메뉴 객체 배열 → 화면에 넣을 HTML 문자열 배열 → join 으로 한 문자열
const items = menus.map((menu) =>
    `<li>${menu.menuName} ${menu.menuPrice.toLocaleString()}원${menu.orderableStatus === 'N' ? ' (품절)' : ''}</li>`
);
console.log(items.join('\n'));

// 3. 객체를 돌려줄 때는 중괄호를 소괄호로 감싼다.
const cards = menus.map((menu, index) => ({
    no: index + 1,
    name: menu.menuName,
    soldOut: menu.orderableStatus === 'N'
}));
console.log(cards);

// 4. 원본 배열은 바뀌지 않는다.
console.log(menus.length, menus[0].menuName);
