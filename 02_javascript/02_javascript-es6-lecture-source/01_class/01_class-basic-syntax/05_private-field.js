// private 필드
// 이전 방식 : 밖에서 쓰지 말라는 뜻으로 이름 앞에 _를 붙였다. (관례일 뿐 막히지는 않는다)
class OldAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this._balance = balance;
    }
    get balance() {
        return this._balance;
    }
    withdraw(amount) {
        if (amount > this._balance) {
            console.log(`잔액이 부족해 ${amount}원을 꺼낼 수 없다.`);
            return;
        }
        this._balance -= amount;
    }
}

const oldAccount = new OldAccount('홍길동', 10000);
oldAccount.withdraw(50000);         // 메서드는 막는다.
oldAccount._balance = -40000;       // 메서드를 거치지 않고 바로 바꿀 수 있다.
console.log(oldAccount.balance);
console.log(Object.keys(oldAccount));
console.log('--------------------');

// ES2022 : 이름 앞에 #을 붙이면 클래스 안에서만 쓸 수 있는 private 필드가 된다.
// private 필드는 클래스 몸체 안에 반드시 선언한다. 보통 몸체 맨 위에 모아 둔다.
class Account {
    #balance;

    constructor(owner, balance) {
        this.owner = owner;
        this.#balance = balance;
    }
    // getter만 두고 setter를 두지 않으면 밖에서는 읽기만 할 수 있다.
    get balance() {
        return this.#balance;
    }
    withdraw(amount) {
        if (!this.#canPay(amount)) {
            console.log(`잔액이 부족해 ${amount}원을 꺼낼 수 없다.`);
            return;
        }
        this.#balance -= amount;
    }
    // 메서드 이름 앞에 #을 붙이면 private 메서드가 된다.
    #canPay(amount) {
        return amount <= this.#balance;
    }
}

const account = new Account('신사임당', 10000);
account.withdraw(50000);
account.withdraw(3000);
console.log(account.balance);
console.log(Object.keys(account));      // private 필드는 목록에 나오지 않는다.
console.log(account._balance);          // 그런 프로퍼티는 없다.
// console.log(account.#balance); -> SyntaxError: Private field '#balance' must be declared in an enclosing class
