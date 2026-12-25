// 장바구니 객체 메서드
const cart = {
    // 담은 메뉴. 키는 메뉴 이름, 값은 { price: 가격, quantity: 수량 } 객체이다.
    items: {},

    // add(name, price) — 메뉴를 담는다. 이미 담긴 메뉴면 수량만 1 늘린다.
    add(name, price) {
        if (name in this.items) {
            this.items[name].quantity++;

        } else {
            this.items[name] = { price, quantity: 1 };
        }
    },

    // remove(name) — 메뉴를 뺀다. 담기지 않은 메뉴면 「장바구니에 없다: 메뉴 이름」을 출력한다.
    remove(name) {
        if (!(name in this.items)) {
            console.log(`장바구니에 없다: ${name}`);
            return;
        }

        delete this.items[name];
    },

    // getTotal() — 담은 메뉴의 (가격 x 수량)을 모두 더해 돌려준다.
    getTotal() {
        let total = 0;

        for (const name in this.items) {
            const items = this.items[name];
            total += items.price * items.quantity;
        }

        return total;
    },

    // print() — 메뉴마다 「- 이름 가격원 x 수량」을 출력하고, 마지막에 「합계: 금액원」을 출력한다.
    print() {
        for (const name in this.items) {
            const items = this.items[name];
            console.log(`- ${name} ${items.price}원 x ${items.quantity}`);
        }

        console.log(`합계: ${this.getTotal()}원`);
    },
};

// 아래 코드는 고치지 않는다.
cart.add('열무김치라떼', 4500);
cart.add('우럭스무디', 5000);
cart.add('열무김치라떼', 4500);
cart.add('홍어마카롱', 9000);
cart.print();

cart.remove('우럭스무디');
cart.remove('생갈치쉐이크');
cart.print();
