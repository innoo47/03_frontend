/* 동기 작업과 비동기 작업 (Node.js로 실행: node 01_async-intro.js) */
function sayHello() {
  console.log('Hello World!');
}

// 동기 : 작업이 순서대로 진행되고, 앞 작업이 끝나야 다음 작업이 진행된다.
// waitSync는 반복문을 돌며 1초 동안 기다린다. 기다리는 동안에는 다른 코드가 하나도 실행되지 않는다.
function waitSync(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {}
}

sayHello();
waitSync(1000);
console.log('end 1');

// 비동기 : 작업이 끝나기를 기다리지 않고 다음 작업을 진행한다.
// setTimeout은 콜백 함수를 타이머에 맡기고 바로 끝난다. 나중에 비동기로 실행되는 것은 콜백 함수이다.
// 지연 시간 1000은 "최소 1초 뒤"라는 뜻이다. 정확히 1초 뒤에 실행된다는 보장은 없다.
setTimeout(sayHello, 1000);
console.log('end 2');
