// 함수 호이스팅

// 함수 선언문은 코드가 실행되기 전에 자바스크립트 엔진이 함수 객체를 먼저 만든다.
// 따라서 함수 선언 이전에 함수 참조 및 호출이 가능하다.
// 함수 선언문이 코드의 선두로 끌어올려진 것처럼 동작하는 것을 "함수 호이스팅"이라고 한다.

// 변수 할당문의 값은 할당문이 실행되는 시점, 즉 런타임에 평가 되므로
// 함수 표현식의 리터럴도 할당문이 실행 되는 시점에 평가 되어 함수 객체가 된다.

console.log(hello('홍길동'));
// 함수 표현식은 할당문이 실행되기 전에 호출할 수 없다.
// console.log(hi('유관순')); -> ReferenceError: Cannot access 'hi' before initialization

// 함수 선언문
function hello(name) {
    return `${name}님 안녕하세요`;
}

// 함수 표현식
const hi = function (name) {
    return `${name}님 안녕~`;
};

console.log(hi('유관순'));