// 메뉴 생성자 함수
// Menu 생성자 함수를 작성한다.
// - Menu(name, price)로 이름과 가격을 받아 name, price 프로퍼티에 넣는다.
// - new 없이 호출해도 Menu 인스턴스를 돌려준다.

// TODO: Menu 생성자 함수를 작성한다.
function Menu(name, price) {
    if(!new.target) {
        return new Menu(name, price);
    }

    this.name = name;
    this.price = price;
}


// 아래 코드는 고치지 않는다.
const latte = new Menu('열무김치라떼', 4500);
const smoothie = new Menu('우럭스무디', 5000);
const gukbap = Menu('한우딸기국밥', 20000);    // new를 빠뜨렸다.

console.log(latte);
console.log(smoothie);
console.log(gukbap);
console.log(gukbap instanceof Menu);
console.log(latte.constructor === Menu);
