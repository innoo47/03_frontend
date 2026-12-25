// filter, find, some : 조건에 맞는 요소 고르기
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, categoryCode: 4, orderableStatus: 'N' },
    { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, categoryCode: 4, orderableStatus: 'Y' },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, categoryCode: 12, orderableStatus: 'Y' }
];

// 1. filter : 조건이 true 인 요소를 모두 모은 새 배열 (없으면 빈 배열)
const koreanFood = menus.filter((menu) => menu.categoryCode === 4);
console.log(koreanFood.map((menu) => menu.menuName));

// 2. find : 조건이 true 인 첫 요소 하나 (없으면 undefined)
const selected = menus.find((menu) => menu.menuCode === 7);
console.log(selected.menuName);
console.log(menus.find((menu) => menu.menuCode === 100));

// 3. 조건이 여러 개면 && 로 잇는다.
const cheapOrderable = menus.filter((menu) => menu.orderableStatus === 'Y' && menu.menuPrice < 10000);
console.log(cheapOrderable.map((menu) => menu.menuName));

// 4. 검색어가 비어 있으면 거르지 않는다 : 조건을 쓸지 말지도 식으로 정할 수 있다.
const keyword = '';
const searched = menus.filter((menu) => keyword === '' || menu.menuName.includes(keyword));
console.log(searched.length);

// 5. some : 조건에 맞는 요소가 하나라도 있는지 true / false
console.log(menus.some((menu) => menu.orderableStatus === 'N'));
