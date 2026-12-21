// 클로저로 값 숨기기
// balance 는 createWallet 안에만 있으므로, 돌려준 함수를 통해서만 읽고 바꿀 수 있다.
function createWallet(owner) {
    let balance = 0;

    function deposit(amount) {
        if (amount <= 0) {
            console.log('0원보다 큰 금액만 넣을 수 있다.');
            return;
        }
        balance += amount;
        console.log(`${owner} 잔액: ${balance}원`);
    }

    function getBalance() {
        return balance;
    }

    // 함수 두 개를 객체에 담아 돌려준다. 객체는 4장에서 자세히 다룬다.
    return { deposit: deposit, getBalance: getBalance };
}

const wallet = createWallet('신사임당');
wallet.deposit(5000);
wallet.deposit(-1000);   // 잘못된 금액은 함수 안에서 걸러진다.
wallet.deposit(3000);
console.log(wallet.getBalance());
console.log(wallet.balance);   // 밖에서는 balance 를 직접 읽을 수 없다.
