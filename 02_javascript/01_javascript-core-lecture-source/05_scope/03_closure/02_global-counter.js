// 전역 변수로 만든 카운터
// count 가 전역 변수라서 어느 코드에서든 값을 바꿀 수 있다.
let count = 0;

function increase() {
    return ++count;
}

console.log(increase());
console.log(increase());
count = 100;    // 다른 코드가 실수로 값을 바꿨다.
console.log(increase());
