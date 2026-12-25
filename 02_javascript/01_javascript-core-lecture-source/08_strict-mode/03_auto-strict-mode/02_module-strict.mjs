// 모듈(.mjs 파일, <script type="module">)은 자동으로 엄격 모드이다. 'use strict'를 적지 않아도 된다.
console.log(this);      // 모듈 최상위의 this는 undefined이다.

function getThis() {
    return this;
}
console.log(getThis()); // 일반 함수로 호출하면 undefined이다.

try {
    score = 100;        // 선언하지 않은 변수에 값을 넣는 실수
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}
