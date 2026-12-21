/* Promise 객체를 사용하는 방법으로 async, await 라는 키워드가 ES2017(ES8)에서 추가 되었다.
 * (Node.js로 실행: node 04_async-await.js)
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

// 함수 앞에 async 키워드를 작성한다. async 함수는 항상 Promise를 돌려준다.
async function run() {
  // Promise를 반환하는 함수 호출 앞에 await 키워드를 작성한다.
  // await는 Promise가 끝날 때까지 이 함수의 다음 줄로 넘어가지 않는다.
  // 비동기 작업을 동기 작업처럼 위에서 아래로 읽히게 작성할 수 있다.
  try {
    let result = await increase(0);
    console.log(result);
    result = await increase(result);
    console.log(result);
    result = await increase(result);
    console.log(result);
    result = await increase(result);   // 40이 되어 reject → catch로 이동
    console.log(result);
  } catch (e) {
    console.log(`오류: ${e.message}`);
  } finally {
    // 성공하든 실패하든 마지막에 한 번 실행된다.
    console.log('계산을 마쳤습니다.');
  }
}

run();
