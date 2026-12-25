// 클래스 몸체는 자동으로 엄격 모드이다. 'use strict'를 적지 않아도 된다.
class Order {
    menuName = '열무김치라떼';

    getThis() {
        return this;
    }

    addTotal() {
        total = 4500;   // 선언하지 않은 변수에 값을 넣는 실수
    }
}

const order = new Order();
const getThis = order.getThis;      // 메서드를 꺼내 일반 함수로 호출한다.
console.log(getThis());             // undefined

try {
    order.addTotal();
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

// 클래스 밖은 엄격 모드가 아니므로 같은 실수가 조용히 넘어간다.
function addTotal() {
    total = 4500;
}
addTotal();
console.log(total);
