// 블록 레벨 스코프
// let, const 로 선언한 변수는 if, for 같은 코드 블록도 지역 스코프로 인정한다.
// var 로 선언한 변수는 함수 블록만 지역 스코프로 인정한다.

if (true) {
    var oldMessage = 'var 는 if 블록 밖에서도 보인다.';
    let newMessage = 'let 은 if 블록 안에서만 보인다.';
}
console.log(oldMessage);
// console.log(newMessage); -> ReferenceError: newMessage is not defined

for (var i = 0; i < 3; i++) {}
for (let j = 0; j < 3; j++) {}
console.log(i);
// console.log(j); -> ReferenceError: j is not defined

function test() {
    var inFunction = '함수 안의 var';
}
test();
// console.log(inFunction); -> ReferenceError: inFunction is not defined (var 도 함수 블록은 지역 스코프로 인정한다)
