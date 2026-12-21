// 메뉴 목록 그리기
// 아래 menus 배열을 #menu-list 안에 li 요소로 그린다. (배열은 고치지 않는다)
// li 하나의 모양
//   - data-code 어트리뷰트에 메뉴 코드
//   - <strong class="name">메뉴 이름</strong>
//   - <span class="price">4,500원</span>
//   - 주문할 수 없는 메뉴(orderableStatus가 'N')는 li에 sold-out 클래스를 붙이고 끝에 <em>품절</em>을 넣는다.
// 메뉴 이름에 태그 글자가 있어도 글자 그대로 보여야 한다.
// #count에는 「주문 가능 5개 / 전체 6개」처럼 쓴다.

const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, orderableStatus: 'Y' },
    { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
    { menuCode: 6, menuName: '생마늘샐러드', menuPrice: 12000, orderableStatus: 'Y' },
    { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, orderableStatus: 'Y' },
    { menuCode: 22, menuName: '<b>신메뉴</b>', menuPrice: 3000, orderableStatus: 'Y' },
];

// TODO: 메뉴 객체 하나로 li 요소 하나를 만들어 돌려주는 함수를 작성한다.

// TODO: 모든 메뉴의 li를 #menu-list에 넣는다.

// TODO: #count에 주문 가능한 메뉴 수와 전체 메뉴 수를 쓴다.
