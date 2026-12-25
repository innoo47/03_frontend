// 값 보관함 만들기
// 값 하나를 보관하고, 값이 바뀌면 등록된 함수들을 부르는 보관함을 만든다.
function createStore(initialValue) {
    let value = initialValue;
    const listeners = [];

    // 지금 값을 돌려준다.
    function get() {
        return value;
    }

    // TODO: 새 값 또는 "이전 값을 받아 새 값을 돌려주는 함수"를 받는다.
    //       새 값이 지금 값과 같으면(===) 아무것도 하지 않는다.
    //       값이 바뀌면 등록된 함수를 모두 새 값으로 부른다.
    function set(next) {

    }

    // TODO: 값이 바뀔 때 부를 함수를 등록한다.
    function subscribe(listener) {

    }

    return { get, set, subscribe };
}

// 아래 코드는 고치지 않는다.
const count = createStore(0);
count.subscribe((value) => console.log(`화면 다시 그리기: ${value}`));
const before = count.get();
count.set(1);
count.set((prev) => prev + 1);
count.set((prev) => prev + 1);
count.set(3);
console.log(`set 전에 꺼낸 값: ${before}`);
console.log(`지금 값: ${count.get()}`);

const cart = createStore([]);
cart.subscribe((items) => console.log(`장바구니 다시 그리기: ${items.length}개`));
cart.set((prev) => [...prev, '열무김치라떼']);
const same = cart.get();
same.push('민트미역국');
cart.set(same);
console.log(`실제 배열: ${cart.get().join(', ')}`);
cart.set((prev) => [...prev, '홍어마카롱']);
