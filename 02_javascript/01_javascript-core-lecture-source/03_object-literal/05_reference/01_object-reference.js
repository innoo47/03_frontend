// 객체와 참조
// 원시 값을 다른 변수에 대입하면 값이 복사된다.
let price = 4500;
let copyPrice = price;
copyPrice = 5000;
console.log(price, copyPrice);

// 객체를 다른 변수에 대입하면 객체가 복사되지 않고, 같은 객체를 가리키는 참조가 복사된다.
const menu = { menuName : '열무김치라떼', menuPrice : 4500 };
const sameMenu = menu;
sameMenu.menuPrice = 5000;
console.log(menu.menuPrice);

// === 는 객체의 내용이 아니라, 두 변수가 같은 객체를 가리키는지를 비교한다.
const otherMenu = { menuName : '열무김치라떼', menuPrice : 5000 };
console.log(menu === sameMenu);
console.log(menu === otherMenu);

// 내용이 같은지는 프로퍼티를 하나씩 비교해야 한다.
console.log(menu.menuName === otherMenu.menuName && menu.menuPrice === otherMenu.menuPrice);
