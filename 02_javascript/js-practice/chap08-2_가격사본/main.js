// 메뉴 가격을 바꾼 사본
// 행사 기간에만 쓸 메뉴 목록이 필요하다. 원래 메뉴 목록은 그대로 남아 있어야 한다.
// 아래 menus 배열은 고치지 않는다.
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, options: { size: 'R' } },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, options: { size: 'R' } },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, options: { size: 'R' } },
];

// TODO 1: changePrice(menu, price)는 menu의 사본을 만들어 menuPrice만 price로 바꿔 돌려준다.
function changePrice(menu, price) {
    return { ... menu, menuPrice : price };
}

// TODO 2: discountAll(list, rate)는 모든 메뉴의 가격을 rate만큼 깎은 새 배열을 돌려준다.
//         깎은 가격은 반올림한 정수이고, changePrice를 사용한다.
function discountAll(list, rate) {
    return list.map(menu => changePrice(menu, Math.round(menu.menuPrice * (1 - rate))));
}

// TODO 3: sizeUpCopy(menu)는 options.size만 'L'로 바꾼 사본을 돌려준다.
//         원본 menu와 원본 menu.options는 바뀌면 안 된다.
function sizeUpCopy(menu) {
    return { ... menu, options: { ... menu.options, size: 'L' }};
}


// 아래 코드는 고치지 않는다.
const eventMenus = discountAll(menus, 0.1);
console.log(eventMenus.map(m => `${m.menuName} ${m.menuPrice}원`).join(', '));
console.log(menus.map(m => `${m.menuName} ${m.menuPrice}원`).join(', '));

const large = sizeUpCopy(menus[0]);
console.log(large.options.size, menus[0].options.size);
console.log(large === menus[0], large.options === menus[0].options);
