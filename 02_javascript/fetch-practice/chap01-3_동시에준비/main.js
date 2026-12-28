// 동시에 준비하기
const order1 = [
  { menuName: "열무김치라떼", orderableStatus: "Y", time: 300 },
  { menuName: "우럭스무디", orderableStatus: "Y", time: 100 },
  { menuName: "홍어마카롱", orderableStatus: "Y", time: 200 },
];
const order2 = [
  { menuName: "생갈치쉐이크", orderableStatus: "Y", time: 300 },
  { menuName: "앙버터김치찜", orderableStatus: "N", time: 100 },
  { menuName: "돌미나리백설기", orderableStatus: "Y", time: 200 },
];

// 아래 함수는 고치지 않는다.
// time(ms) 뒤에 "○○ 완료"를 출력하고 메뉴 이름으로 성공한다. 주문할 수 없는 메뉴는 time 뒤에 실패한다.
function prepare(menu) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu.orderableStatus === "N") {
        reject(new Error(`${menu.menuName}은(는) 지금 주문할 수 없습니다.`));
        return;
      }
      console.log(`${menu.menuName} 완료`);
      resolve(menu.menuName);
    }, menu.time);
  });
}

// TODO: prepareAll(order) 함수를 async 함수로 작성한다.
//   - 주문에 든 메뉴를 모두 동시에 준비하기 시작한다.
//   - 모두 성공하면 "모두 준비 완료: " 뒤에 메뉴 이름을 주문한 순서대로 쉼표로 이어 출력한다.
//   - 하나라도 실패하면 "주문 실패: " 뒤에 오류 메시지를 출력한다.
async function prepareAll(order) {
  let complete = [];
  try {
    for (const arr of order) {
      try {
        await Promise.all([prepare(arr)]);
        complete.push(arr.menuName);
      } catch (error) {
        console.log(`주문 실패: ${error.message}`);
      }
    }
  } finally {
    console.log(`모두 준비 완료: ${complete}`);
  }
}

// 아래 코드는 고치지 않는다.
async function main() {
  await prepareAll(order1);
  console.log("---");
  await prepareAll(order2);
}

main();
