// 조건문
// if, else if, else 와 switch 는 Java와 쓰는 방법이 같다.
const score = 85;

if (score >= 90) {
    console.log('A');
} else if (score >= 80) {
    console.log('B');
} else {
    console.log('C');
}

// 조건식에는 boolean이 아닌 값도 쓸 수 있다.
// Truthy 값이면 참으로, Falsy 값이면 거짓으로 본다.
const nickname = '';
if (nickname) {
    console.log(`별명: ${nickname}`);
} else {
    console.log('별명이 없다.');
}

// switch 는 case 값을 일치 비교(===)로 비교한다.
const day = '토';
switch (day) {
    case '토':
    case '일':
        console.log('주말');
        break;
    default:
        console.log('평일');
}

// 문자 '1'과 숫자 1은 다른 case 이다.
const input = '1';
switch (input) {
    case 1:
        console.log('숫자 1');
        break;
    case '1':
        console.log('문자 1');
        break;
}
