// 화면용 데이터로 바꾸기
const categories = [
    { categoryCode: 4, categoryName: '한식' },
    { categoryCode: 8, categoryName: '커피' },
    { categoryCode: 10, categoryName: '기타' },
    { categoryCode: 12, categoryName: '서양' }
];
const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, categoryCode: 8, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, categoryCode: 4, orderableStatus: 'N' },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, categoryCode: 12, orderableStatus: 'Y' },
    { menuCode: 21, menuName: '버섯카레빙수', menuPrice: 11000, categoryCode: 99, orderableStatus: 'Y' }
];

// TODO: 메뉴 하나와 순서(index)를 받아 화면용 객체를 돌려주는 화살표 함수
//   프로퍼티 순서: no, name, categoryName, priceText, soldOut
const toCard = (menu, index) => {};

// TODO: menus 를 화면용 객체 배열로 바꾼다.
const cards = [{}];

// 아래 코드는 고치지 않는다.
cards.forEach((card) => {
    console.log(`${card.no}. ${card.name} | ${card.categoryName} | ${card.priceText} | 품절: ${card.soldOut}`);
});
console.log(`카드 프로퍼티: ${Object.keys(cards[0]).join(', ')}`);
console.log(`원본 첫 메뉴 프로퍼티: ${Object.keys(menus[0]).join(', ')}`);
