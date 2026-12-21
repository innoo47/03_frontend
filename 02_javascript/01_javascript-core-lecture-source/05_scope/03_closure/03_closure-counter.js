// 클로저로 만든 카운터
// makeCounter 의 실행이 끝나도, 돌려준 함수는 자신이 정의된 곳의 count 를 기억한다.
function makeCounter() {
    let count = 0;
    return function () {
        return ++count;
    };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());
// console.log(count); -> ReferenceError: count is not defined (밖에서는 count 에 접근할 수 없다)

// makeCounter 를 다시 호출하면 count 를 따로 가진 카운터가 새로 만들어진다.
const counter2 = makeCounter();
console.log(counter2());
console.log(counter());
