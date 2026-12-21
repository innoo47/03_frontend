// 메서드 체이닝
// 주문 가능한 메뉴의 가격 합계를 구한다.
const menus = [
    { menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuName: '생마늘샐러드', menuPrice: 12000, orderableStatus: 'Y' },
    { menuName: '홍어마카롱', menuPrice: 9000, orderableStatus: 'Y' }
];

// 1. for 문 : 조건 검사와 합계 계산이 반복문 하나 안에 섞여 있다.
let total = 0;
for (const menu of menus) {
    if (menu.orderableStatus === 'Y') {
        total += menu.menuPrice;
    }
}
console.log(total);

// 2. 메서드 체이닝 : 메서드가 돌려준 배열에 바로 다음 메서드를 호출한다.
//    고르기(filter) → 바꾸기(map) → 합치기(reduce) 단계가 메서드 이름으로 드러난다.
const total2 = menus
    .filter(menu => menu.orderableStatus === 'Y')
    .map(menu => menu.menuPrice)
    .reduce((sum, price) => sum + price, 0);
console.log(total2);
