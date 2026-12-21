// 순수 함수와 비순수 함수
// 순수 함수 : 외부 상태에 의존하지 않고 외부 상태를 변경하지 않는 함수
// 비순수 함수 : 외부 상태에 의존하거나 외부 상태를 변경하는 함수
// 함수 외부의 상태의 변경을 지양하는 순수 함수를 사용하는 것이 좋다.

let cnt = 0;

// 순수 함수는 같은 인수를 넣으면 항상 같은 값을 돌려주고, 함수 밖의 값을 바꾸지 않는다.
function increase(n) { return ++n; }

// 비순수 함수는 외부 상태에 의존하며 외부 상태를 변경하여 상태 변화를 추적하기 어렵게 한다.
function decrease() { return --cnt; }

console.log(increase(cnt), increase(cnt)); // 몇 번 불러도 같은 값
console.log(decrease(), decrease());       // 부를 때마다 값이 바뀐다.
console.log(cnt);                          // 함수 밖의 cnt가 바뀌었다.
