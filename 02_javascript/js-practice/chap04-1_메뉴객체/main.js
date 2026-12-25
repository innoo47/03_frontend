// 메뉴 객체 출력
// TODO 1: 메뉴 코드 1, 이름 '열무김치라떼', 가격 4500, 주문 가능 'Y'를 가진 menu 객체를 만든다.
//         프로퍼티 키는 menuCode, menuName, menuPrice, orderableStatus 이다.
const menu = {
    menuCode : 1,
    menuName : '열무김치라떼',
    menuPrice : 4500,
    orderableStatus : 'Y',
};


console.log(`${menu.menuName}: ${menu.menuPrice}원`);

// TODO 2: 가격을 5000으로 바꾼다.
menu.menuPrice = 5000;


console.log(`가격을 바꾼 뒤: ${menu.menuPrice}원`);

// TODO 3: categoryName 프로퍼티('커피')를 추가하고 orderableStatus 프로퍼티를 지운다.
menu.categoryName = '커피';
delete menu.orderableStatus;


console.log(menu);

// TODO 4: key 변수에 담긴 이름의 프로퍼티 값을 「key로 읽은 값: 값」 모양으로 출력한다.
const key = 'menuName';
console.log(`key로 읽은 값: ${menu[key]}`);
