// 엄격 모드가 아닐 때와 비교

// 1. 일반 함수로 호출한 함수의 this
function sloppyThis() {
    return this === globalThis;
}
function strictThis() {
    'use strict';
    return this;
}
console.log(sloppyThis());      // 엄격 모드가 아니면 this는 전역 객체이다.
console.log(strictThis());      // 엄격 모드에서는 undefined이다.

// 그래서 생성자 함수를 new 없이 호출하는 실수가 바로 드러난다.
function Student(name) {
    'use strict';
    this.name = name;
}
try {
    Student('강감찬');
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

// 2. 매개변수를 바꾸면 arguments도 바뀌는가
function sloppyArguments(x) {
    x = 2;
    return arguments[0];
}
function strictArguments(x) {
    'use strict';
    x = 2;
    return arguments[0];
}
console.log(sloppyArguments(1));    // 엄격 모드가 아니면 매개변수와 arguments가 함께 바뀐다.
console.log(strictArguments(1));    // 엄격 모드에서는 arguments에 처음 받은 인수가 남는다.
