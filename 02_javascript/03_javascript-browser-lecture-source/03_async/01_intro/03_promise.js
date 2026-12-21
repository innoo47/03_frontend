/* 콜백 지옥과 같은 코드가 형성되지 않도록 ES6부터 Promise 객체를 추가했다.
 * (Node.js로 실행: node 03_promise.js)
 */
function increase(number) {
  /* resolve : 성공 시 호출할 함수, reject : 실패 시 호출할 함수 */
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = number + 10;
      // 실패 시에는 에러 객체를 전달한다.
      if (result > 30) {
        const e = new Error('NumberTooBig');
        return reject(e);
      }
      // 성공 시에는 연산 된 결과를 전달한다.
      resolve(result);
    }, 1000);
  });

  return promise;
}

// Promise 객체를 바로 출력하면 아직 끝나지 않은 상태(pending)만 보인다. 결과 값을 직접 꺼낼 수 없다.
console.log(increase(0));

// then 메서드에 비동기 작업이 끝난 뒤 할 일을 적는다.
increase(0)
  .then(number => { // resolve 함수로 전달한 값이 then 콜백의 매개변수로 전달 됨
    console.log(number);
    return increase(number);
  })
  .then(number => { // 이전 then 콜백이 돌려준 Promise의 결과가 매개변수로 전달 됨
    console.log(number);
    return increase(number);
  })
  .then(number => {
    console.log(number);
    return increase(number);
  })
  .catch(e => { // reject 함수로 전달한 값이 catch 콜백의 매개변수로 전달 됨
    console.log(e.message);
  });
