// 클래스 필드
// 이전에는 인스턴스의 프로퍼티를 constructor 안에서 this.이름 = 값 으로만 만들었다.
// 프로퍼티가 많아지면 어떤 프로퍼티가 있는지 constructor를 끝까지 읽어야 알 수 있다.
class OldOrder {
    constructor(menuName) {
        this.menuName = menuName;
        this.quantity = 1;
        this.status = '접수';
    }
}

// ES2022부터 클래스 몸체에 필드를 선언할 수 있다. (클래스 필드) 보통 몸체 맨 위에 모아 둔다.
// 초기값이 정해진 프로퍼티는 필드에, 인수로 받는 값은 constructor에 둔다.
class Order {
    quantity = 1;
    status = '접수';

    constructor(menuName) {
        this.menuName = menuName;
    }
}

console.log(new OldOrder('열무김치라떼'));
console.log(new Order('열무김치라떼'));

// 필드는 인스턴스마다 따로 만들어진다.
const order1 = new Order('우럭스무디');
const order2 = new Order('생갈치쉐이크');
order1.quantity = 3;
console.log(order1.quantity, order2.quantity);
