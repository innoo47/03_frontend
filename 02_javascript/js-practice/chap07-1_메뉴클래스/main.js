// 메뉴 클래스
// Menu 클래스를 작성한다.
// - constructor(name, price)로 이름과 가격을 받는다.
// - 가격은 private 필드 #price에 담는다. #price의 처음 값은 0이다.
// - price getter는 가격을 돌려준다.
// - price setter는 0보다 작은 값을 받으면 값을 바꾸지 않고 "가격은 0 이상이어야 한다: -1000"처럼 출력한다.
// - info()는 "열무김치라떼 4,500원" 형식의 문자열을 돌려준다.

// TODO: Menu 클래스를 작성한다.
class Menu {
    name;
    #price = 0;

    constructor(name, price) {
        this.name = name;
        this.#price = price;
    }

    get name() {
        return this.name;
    }

    get price() {
        return this.#price;
    }

    set price(value) {
        if(value < 0) {
            console.log(`가격은 0 이상이어야 한다: -1000`);
        }
        this.#price = value;
    }

    info() {
        return `${this.name} ${this.#price.toLocaleString('ko-KR')}원`;
    }

}


// 아래 코드는 고치지 않는다.
const latte = new Menu('열무김치라떼', 4500);
const gukbap = new Menu('한우딸기국밥', 20000);
console.log(latte.info());
console.log(gukbap.info());

latte.price = 5000;
console.log(latte.info());

latte.price = -1000;
console.log(latte.info());

const wrong = new Menu('생마늘샐러드', -12000);
console.log(wrong.price);
console.log(Object.keys(latte));
