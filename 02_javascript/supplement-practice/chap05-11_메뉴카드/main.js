// 메뉴 카드 문구
// TODO: 매개변수 자리에서 구조 분해하고, 없을 때 쓸 기본값을 정한다.
//   orderableStatus 기본값 'Y', badge 기본값 ''
//   출력 모양: [배지] 이름 - 가격원 (품절)   (배지가 없으면 [배지] 를 빼고, 품절이 아니면 (품절) 을 뺀다)
function menuCard(menu) {
    return '';
}

// TODO: 구조 분해의 ...rest 문법으로 menuCode 와 나머지 프로퍼티를 나누어 { code, info } 로 돌려준다.
function splitMenu(menu) {
    return { code: 0, info: {} };
}

// 아래 코드는 고치지 않는다.
const menu = { menuCode: 7, menuName: '민트미역국', menuPrice: 15000, orderableStatus: 'Y' };
console.log(menuCard({ menuName: '열무김치라떼', menuPrice: 4500 }));
console.log(menuCard({ menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' }));
console.log(menuCard(menu));
console.log(menuCard({ ...menu, badge: '신메뉴' }));
console.log(menuCard({ ...menu, orderableStatus: 'N', badge: '인기' }));
const { code, info } = splitMenu(menu);
console.log(`번호: ${code}, 나머지: ${Object.keys(info).join(', ')}`);
console.log(`원본 프로퍼티: ${Object.keys(menu).join(', ')}`);
