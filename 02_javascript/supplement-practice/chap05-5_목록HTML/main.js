// 메뉴 목록 HTML 만들기
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, orderableStatus: 'Y' },
    { menuCode: 10, menuName: '코다리마늘빵', menuPrice: 7000, orderableStatus: 'N' },
    { menuCode: 12, menuName: '날치알스크류바', menuPrice: 2000, orderableStatus: 'Y' }
];

// 메뉴 하나를 <li> 한 줄로 바꾼다. 품절 메뉴만 class="sold-out"과 ' (품절)'을 붙인다.
// TODO: 줄 앞에 공백 두 칸을 둔다.
function renderMenuItem(menu) {
    return '';
}

// 메뉴 배열을 <ul> 목록 문자열로 바꾼다. 메뉴가 없으면 안내 문단을 돌려준다.
// TODO: for 문 없이 map 과 join 으로 만든다.
function renderMenuList(menus) {
    return '';
}

// 아래 코드는 고치지 않는다.
console.log(renderMenuList(menus));
console.log(renderMenuList([]));
console.log(`원본 메뉴 수: ${menus.length}`);
