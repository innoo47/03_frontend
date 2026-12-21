// 렉시컬 스코프
// 함수의 상위 스코프는 함수를 "어디서 정의했는지"로 정해진다.
// 함수를 "어디서 호출했는지"와는 관계가 없다.
const x = 1;

function foo() {
    const x = 10;
    bar();
}

// bar 는 전역에서 정의했으므로 bar 의 상위 스코프는 전역이다.
function bar() {
    console.log(x);
}

foo();
bar();
