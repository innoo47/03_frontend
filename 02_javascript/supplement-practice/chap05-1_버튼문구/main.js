// 주문 버튼 문구
const menus = [
    { menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuName: '한우딸기국밥', menuPrice: 20000, orderableStatus: 'Y' },
    { menuName: '민트미역국', menuPrice: 15000, orderableStatus: 'N' }
];

// TODO: 세 함수 모두 if 문 없이 return 한 줄로 쓴다.

// 주문 가능이면 '주문 가능', 품절이면 '품절'을 돌려준다.
function getStatusText(menu) {

}

// 주문 가능이면 '담기', 품절이면 '재입고 알림'을 돌려준다.
function getButtonText(menu) {

}

// 15000원 이상이면 이름 앞에 '[추천] '을 붙이고, 아니면 이름만 돌려준다.
function getDisplayName(menu) {

}

// 아래 코드는 고치지 않는다.
menus.forEach((menu) => {
    console.log(`${getDisplayName(menu)} | ${getStatusText(menu)} | ${getButtonText(menu)}`);
});
