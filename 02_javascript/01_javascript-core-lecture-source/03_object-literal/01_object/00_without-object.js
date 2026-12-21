// 객체 없이 메뉴 정보 다루기
// 메뉴 하나의 정보를 변수 여러 개에 나눠 담았다.
const menuName1 = '열무김치라떼';
const menuPrice1 = 4500;
const menuName2 = '우럭스무디';
const menuPrice2 = 5000;

// 메뉴가 늘어날 때마다 변수 이름에 번호를 붙여야 하고,
// 함수에 메뉴 하나를 넘기려면 값을 하나씩 따로 넘겨야 한다.
function printMenu(name, price) {
    console.log(`${name}: ${price}원`);
}

printMenu(menuName1, menuPrice1);
printMenu(menuName2, menuPrice1);   // 짝이 맞지 않는 값을 넘겨도 알아채기 어렵다.
