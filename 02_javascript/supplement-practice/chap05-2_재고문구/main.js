// 재고 안내 문구
const menus = [
    { menuName: '열무김치라떼', stock: 12 },
    { menuName: '우럭스무디', stock: 3 },
    { menuName: '생갈치쉐이크', stock: 1 },
    { menuName: '앙버터김치찜', stock: 0 }
];

// 재고가 0이면 '품절', 1~3이면 '마감 임박 (N개 남음)', 그보다 많으면 '주문 가능'
// TODO: if 문과 return으로 쓴다.
function getStockText(stock) {

}

// 재고가 0이면 '회색', 1~3이면 '빨강', 그보다 많으면 '검정'
// TODO: 삼항 연산자를 겹쳐 return 한 줄로 쓴다.
function getTextColor(stock) {

}

// 아래 코드는 고치지 않는다.
menus.forEach(({ menuName, stock }) => {
    console.log(`${menuName}: ${getStockText(stock)} [${getTextColor(stock)}]`);
});
