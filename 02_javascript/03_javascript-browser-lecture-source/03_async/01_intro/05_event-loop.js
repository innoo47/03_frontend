/* 이벤트 루프와 출력 순서 (Node.js로 실행: node 05_event-loop.js)
 * 1. 동기 코드(콜 스택)를 모두 실행한다.
 * 2. 마이크로태스크 큐(Promise의 then 콜백, await 뒤의 코드)를 모두 비운다.
 * 3. 태스크 큐(setTimeout 콜백 등)에서 하나를 꺼내 실행한다.
 */
console.log('동기 코드 시작');

setTimeout(() => {
  console.log('setTimeout 콜백 (태스크 큐)');
}, 0);

Promise.resolve().then(() => {
  console.log('then 콜백 (마이크로태스크 큐)');
});

async function run() {
  console.log('run 함수 시작 (동기)');
  await null;
  console.log('await 뒤의 코드 (마이크로태스크 큐)');
}
run();

console.log('동기 코드 끝');
