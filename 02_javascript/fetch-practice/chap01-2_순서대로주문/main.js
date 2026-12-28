// 순서대로 주문 처리
const orders = [
  {
    menuName: "열무김치라떼",
    menuPrice: 4500,
    orderableStatus: "Y",
    cookTime: 300,
  },
  {
    menuName: "앙버터김치찜",
    menuPrice: 13000,
    orderableStatus: "N",
    cookTime: 100,
  },
  {
    menuName: "홍어마카롱",
    menuPrice: 9000,
    orderableStatus: "Y",
    cookTime: 100,
  },
];

// 아래 함수는 고치지 않는다.
// 조리를 시작하고 cookTime(ms) 뒤에 주문 객체로 성공한다. 주문할 수 없는 메뉴는 바로 실패한다.
function cook(order) {
  if (order.orderableStatus === "N") {
    return Promise.reject(
      new Error(`${order.menuName}: 지금 주문할 수 없습니다.`),
    );
  }
  console.log(`${order.menuName} 조리 시작`);
  return new Promise((resolve) =>
    setTimeout(() => resolve(order), order.cookTime),
  );
}

// TODO: processOrders(orders) 함수를 async 함수로 작성한다.
//   - 주문을 배열 순서대로 하나씩 조리한다. 앞 주문의 조리가 끝나야 다음 주문을 시작한다.
//   - 조리가 끝나면 "○○ 조리 완료"를 출력하고 가격을 합계에 더한다.
//   - 실패한 주문은 오류 메시지를 출력하고 다음 주문으로 넘어간다.
//   - 모든 주문을 마치면 "합계: ○○원"을 출력한다.
//   - 마지막 줄 "주문 처리 종료"는 finally에서 출력한다.
async function processOrders(orders) {
  let total = 0;
  try {
    for (const order of orders) {
      try {
        let result = await cook(order);
        total += order.menuPrice;
        console.log(`${result.menuName} 조리 완료`);
      } catch (error) {
        console.log(`${error.message}`);
      }
    }
  } finally {
    console.log(`합계: ${total}원`);
    console.log(`주문 처리 종료`);
  }
}

// 아래 코드는 고치지 않는다.
processOrders(orders);
