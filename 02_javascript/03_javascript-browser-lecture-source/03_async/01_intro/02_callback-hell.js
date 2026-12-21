/* 특정 비동기 처리 이후 수행해야 할 내용을 정의하려면 콜백 함수를 중첩해야 한다.
 * 중첩이 많아지다 보면 콜백 지옥이 생길 수 있다.
 * (Node.js로 실행: node 02_callback-hell.js)
 */
function increase(number, callback) {
  setTimeout(() => {
    const result = number + 10;
    if (callback) callback(result);
  }, 1000);
}

// 0 → 10 → 20 → 30을 1초 간격으로 차례대로 계산한다.
// 단계가 하나 늘 때마다 들여쓰기가 한 단계씩 깊어진다.
increase(0, result => {
  console.log(result);
  increase(result, result => {
    console.log(result);
    increase(result, result => {
      console.log(result);
    });
  });
});
