// 검색 조건으로 메뉴 거르기
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8, orderableStatus: 'Y' },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, categoryCode: 10, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, categoryCode: 4, orderableStatus: 'N' },
    { menuCode: 6, menuName: '생마늘샐러드', menuPrice: 12000, categoryCode: 4, orderableStatus: 'Y' },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, categoryCode: 4, orderableStatus: 'Y' },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, categoryCode: 12, orderableStatus: 'Y' },
    { menuCode: 10, menuName: '코다리마늘빵', menuPrice: 7000, categoryCode: 12, orderableStatus: 'N' }
];

// 조건 객체를 받아 메뉴를 거른다. 넘기지 않은 조건은 거르지 않는다.
//   keyword: 이름에 들어 있는 글자 (기본값 '')
//   categoryCode: 분류 번호, 0이면 모든 분류 (기본값 0)
//   onlyOrderable: true 이면 주문 가능 메뉴만 (기본값 false)
// TODO: 매개변수 자리에서 조건 객체를 구조 분해하고, filter 한 번으로 거른다.
function searchMenus(menus, options) {
    return [];
}

// 첫 품절 메뉴 하나만 찾는다. 없으면 undefined 를 돌려준다.
// TODO
function findFirstSoldOut(menus) {

}

// 아래 코드는 고치지 않는다.
const names = (list) => list.length === 0 ? '(결과 없음)' : list.map((menu) => menu.menuName).join(', ');
console.log(`조건 없음: ${names(searchMenus(menus))}`);
console.log(`'김치': ${names(searchMenus(menus, { keyword: '김치' }))}`);
console.log(`' 마늘 ': ${names(searchMenus(menus, { keyword: ' 마늘 ' }))}`);
console.log(`한식: ${names(searchMenus(menus, { categoryCode: 4 }))}`);
console.log(`한식 + 주문 가능: ${names(searchMenus(menus, { categoryCode: 4, onlyOrderable: true }))}`);
console.log(`'마늘' + 주문 가능: ${names(searchMenus(menus, { keyword: '마늘', onlyOrderable: true }))}`);
console.log(`'피자': ${names(searchMenus(menus, { keyword: '피자' }))}`);
console.log(`첫 품절 메뉴: ${findFirstSoldOut(menus)?.menuName ?? '없음'}`);
console.log(`기타 분류 중 첫 품절 메뉴: ${findFirstSoldOut(searchMenus(menus, { categoryCode: 10 }))?.menuName ?? '없음'}`);
console.log(`품절 메뉴가 있다: ${menus.some((menu) => menu.orderableStatus === 'N')}`);
