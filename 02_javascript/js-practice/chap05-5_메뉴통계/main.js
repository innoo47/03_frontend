// 메뉴 통계
const menus = [
    { menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuName: '우럭스무디', menuPrice: 5000, orderableStatus: 'Y' },
    { menuName: '생갈치쉐이크', menuPrice: 6000, orderableStatus: 'Y' },
    { menuName: '갈릭미역파르페', menuPrice: 7000, orderableStatus: 'Y' },
    { menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuName: '생마늘샐러드', menuPrice: 12000, orderableStatus: 'Y' },
    { menuName: '민트미역국', menuPrice: 15000, orderableStatus: 'Y' },
    { menuName: '한우딸기국밥', menuPrice: 20000, orderableStatus: 'Y' },
    { menuName: '홍어마카롱', menuPrice: 9000, orderableStatus: 'Y' },
    { menuName: '코다리마늘빵', menuPrice: 7000, orderableStatus: 'N' },
    { menuName: '정어리빙수', menuPrice: 10000, orderableStatus: 'Y' },
    { menuName: '날치알스크류바', menuPrice: 2000, orderableStatus: 'Y' }
];

// TODO: 배열 메서드로 아래 여섯 줄을 출력한다. for, while 반복문은 쓰지 않는다.
//  1. 주문 가능 메뉴: N개
//  2. 가장 싼 메뉴 3개: 이름, 이름, 이름   (주문 가능 메뉴 중 가격이 낮은 순)
//  3. 주문 가능 메뉴 평균 가격: N원
//  4. 20000원 이상 메뉴가 있다: true 또는 false   (주문 가능 메뉴 중)
//  5. 모든 메뉴가 2000원 이상이다: true 또는 false   (전체 메뉴 중)
//  6. 첫 품절 메뉴: 이름

const orderable = menus.filter(menu => menu.orderableStatus === 'Y');
console.log(`주문 가능 메뉴: ${orderable.length}개`);

console.log(`가장 싼 메뉴 3개: ${orderable
    .toSorted((a, b) => a.menuPrice - b.menuPrice)
    .slice(0, 3)
    .map(menu => menu.menuName)
    .join(', ')
}`);

console.log(`주문 가능 메뉴 평균 가격: ${
    orderable
    .reduce((sum, menu) => sum + menu.menuPrice, 0)
    / orderable.length
}원`);

console.log(`20000원 이상 메뉴가 있다: ${orderable.some(menu => menu.menuPrice >= 20000)}`);

console.log(`모든 메뉴가 2000원 이상이다: ${orderable.every(menu => menu.menuPrice >= 2000)}`);

console.log(`첫 품절 메뉴: ${menus.find(menu => menu.orderableStatus === 'N').menuName}`);

// 아래 줄은 고치지 않는다. 원본 menus 의 순서가 바뀌면 안 된다.
console.log(`원본 첫 메뉴: ${menus[0].menuName}`);
