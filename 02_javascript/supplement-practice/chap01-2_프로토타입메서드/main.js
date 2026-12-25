// 프로토타입에 메서드 두기
// 1. Menu.prototype에 info()를 추가한다. "열무김치라떼 4,500원" 형식의 문자열을 돌려준다.
// 2. Menu.prototype에 totalPrice(quantity)를 추가한다. 가격 × 수량을 돌려준다.
// 3. printKeys(obj) 함수를 작성한다. for...in으로 obj의 프로퍼티 이름을 돌면서
//    객체 자신의 프로퍼티는 "자신: name", 상속 프로퍼티는 "상속: info"처럼 출력한다.
// Menu 생성자 함수와 파일 아래쪽의 출력 코드는 고치지 않는다.

function Menu(name, price) {
    this.name = name;
    this.price = price;
}

// TODO: Menu.prototype에 info()와 totalPrice()를 추가한다.
Menu.prototype.info = function () {
    return `${this.name} ${this.price}`;
};

Menu.prototype.totalPrice = function (quantity) {
    return this.price * quantity;
};

// TODO: printKeys 함수를 작성한다.
function printKeys(obj) {
    for(const key in obj) {
        if(Object.hasOwn(obj, key)) {
            console.log(`자신: ${key}`);
        } else {
            console.log(`상속: ${key}`);
        }
    }
}

// 아래 코드는 고치지 않는다.
const latte = new Menu('열무김치라떼', 4500);
const smoothie = new Menu('우럭스무디', 5000);

console.log(latte.info());
console.log(smoothie.info());
console.log(`${smoothie.name} 3잔: ${smoothie.totalPrice(3).toLocaleString('ko-KR')}원`);
console.log(latte.info === smoothie.info);
console.log(Object.keys(latte));
console.log(Object.getPrototypeOf(latte) === Menu.prototype);
printKeys(latte);
