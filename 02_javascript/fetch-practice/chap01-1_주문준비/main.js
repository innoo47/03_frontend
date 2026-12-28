// 콜백을 Promise로 바꾸기
const menus = [
  { menuName: "열무김치라떼", orderableStatus: "Y" },
  { menuName: "앙버터김치찜", orderableStatus: "N" },
];

// 콜백 방식의 함수 (참고용, 고치지 않는다)
// 0.3초 뒤에 결과를 콜백으로 알려 준다. 첫 번째 인수는 오류, 두 번째 인수는 결과 문장이다.
function prepareWithCallback(menu, callback) {
  setTimeout(() => {
    if (menu.orderableStatus === "N") {
      callback(new Error(`${menu.menuName}은(는) 지금 주문할 수 없습니다.`));
      return;
    }
    callback(null, `${menu.menuName} 준비 완료`);
  }, 300);
}

// TODO 1: prepare(menu) 함수를 작성한다.
//   - Promise를 돌려준다.
//   - 안에서 prepareWithCallback을 부르고, 콜백이 알려 준 결과로 Promise를 끝낸다.
//   - 결과 문장을 받으면 그 문장으로 성공하고, 오류를 받으면 그 오류로 실패한다.
function prepare(menu) {
  return new Promise((resolve, reject) => {
    prepareWithCallback(menu, (error, message) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(message);
    });
  });
}

console.log("주문 접수");

// TODO 2: prepare로 menus[0]을 준비해 결과를 출력하고, 이어서 menus[1]을 준비해 결과를 출력한다.
//   - then으로 순서를 잇는다.
//   - 실패하면 catch에서 오류 메시지만 출력한다.
prepare(menus[0])
  .then((message) => {
    console.log(message);
    return prepare(menus[1]);
  })
  .then((message) => console.log(message))
  .catch((e) => console.log(e.message));
