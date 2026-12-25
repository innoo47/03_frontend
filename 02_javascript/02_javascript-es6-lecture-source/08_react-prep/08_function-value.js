// 함수를 값으로 넘기기
function sayHello() {
    return '안녕하세요';
}

// 1. 함수 이름만 쓰면 함수 자체, 뒤에 ()를 붙이면 호출한 결과이다.
console.log(typeof sayHello);     // 함수 자체
console.log(typeof sayHello());   // 호출한 결과(문자열)

// 2. 나중에 부를 함수를 넘길 때는 이름만 넘긴다.
function runLater(callback) {
    console.log('버튼을 눌렀다.');
    return callback();
}
console.log(runLater(sayHello));

// 3. 인수를 넣어 부르고 싶으면 화살표 함수로 한 번 감싸서 넘긴다.
function greet(name) {
    return `${name}님, 안녕하세요`;
}
console.log(runLater(() => greet('신사임당')));

// 4. 새 값을 바로 주는 대신, 이전 값을 받아 새 값을 돌려주는 함수를 넘길 수도 있다.
let count = 0;
function update(next) {
    count = typeof next === 'function' ? next(count) : next;
}
update(5);
update((prev) => prev + 1);
update((prev) => prev * 2);
console.log(count);
