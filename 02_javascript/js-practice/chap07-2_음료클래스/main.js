// 음료 클래스 상속
// 아래 Menu 클래스는 고치지 않는다.
class Menu {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    info() {
        return `${this.name} ${this.price.toLocaleString('ko-KR')}원`;
    }
}

// TODO: Menu를 상속하는 Drink 클래스를 작성한다.
// - constructor(name, price, size)로 받는다. size는 'R' 또는 'L'이다.
// - 정적 프로퍼티 SIZE_UP_PRICE의 값은 500이다.
// - info()를 오버라이딩한다. 부모 info()의 결과 뒤에 " (L)"처럼 크기를 붙인다.
// - sizeUp()은 size가 'R'이면 'L'로 바꾸고 가격에 SIZE_UP_PRICE를 더한다. 이미 'L'이면 아무것도 하지 않는다.
// - 정적 메서드 compareByPrice(a, b)는 sort에 넘기는 비교 함수이다. 가격이 낮은 음료가 앞에 온다.

class Drink extends Menu {
    constructor(name, price, size) {
        super(name, price);
        this.size = size;
    }

    static SIZE_UP_PRICE = 500;

    info() {
        return `${super.info()} (${this.size})`;
    }

    sizeUp() {
        if(this.size === 'R') {
            this.size = 'L';
            this.price += Drink.SIZE_UP_PRICE;
        }
    }

    static compareByPrice(a, b) {
        return a.price - b.price;
    }
}


// 아래 코드는 고치지 않는다.
const drinks = [
    new Drink('흑마늘아메리카노', 9000, 'R'),
    new Drink('열무김치라떼', 4500, 'R'),
    new Drink('까나리코코넛쥬스', 9000, 'L'),
];
drinks[1].sizeUp();
drinks[1].sizeUp();
drinks[2].sizeUp();
drinks.sort(Drink.compareByPrice);
drinks.forEach(drink => console.log(drink.info()));

const dessert = new Menu('홍어마카롱', 9000);
console.log(dessert.info());
console.log(drinks[0] instanceof Menu, drinks[0] instanceof Drink);
console.log(dessert instanceof Menu, dessert instanceof Drink);
console.log(`크기 올림 가격: ${Drink.SIZE_UP_PRICE}원`);
