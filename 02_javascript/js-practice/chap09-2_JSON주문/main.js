// JSON 주문 데이터 다루기
// 서버에서 받은 주문 목록이 JSON 문자열로 들어왔다. 아래 json은 고치지 않는다.
const json =
  '[{"orderNo":1,"menuName":"열무김치라떼","price":4500,"quantity":4},' +
  '{"orderNo":2,"menuName":"홍어마카롱","price":9000,"quantity":1},' +
  '{"orderNo":3,"menuName":"정어리빙수","price":10000,"quantity":3}]';

// TODO 1: json을 객체 배열 orders로 바꾼다.
const orders = JSON.parse(json);

// TODO 2: 주문마다 amount(price × quantity) 프로퍼티를 더한 새 배열 withAmount를 만든다.
const withAmount = orders.map((order) => ({
  ...order,
  amount: order.price * order.quantity,
}));

// TODO 3: amount가 15000 이상인 주문만 골라 orderNo와 amount만 담은 객체 배열을 만든다.
//         그 배열을 들여쓰기 2칸의 JSON 문자열 report로 바꾼다.
const big = withAmount
  .filter((order) => order.amount >= 15000)
  .map(({ orderNo, amount }) => ({ orderNo, amount }));

const report = JSON.stringify(big, null, 2);

// 아래 코드는 고치지 않는다.
console.log(typeof json, Array.isArray(orders));
console.log(orders[1].menuName);
console.log(withAmount.map((order) => order.amount).join(", "));
console.log(orders[0].amount);
console.log(report);
console.log(typeof report);

// 헷갈릴 만해요. {}는 모양은 같은데 위치에 따라 뜻이 달라지는 기호이고, 이 파일에는 그중 세 가지가 섞여 있어요.

// 1. 객체 만들기: 값이 올 자리의 {}

// const order = { orderNo: 1, price: 4500, quantity: 4 };
// order.price // 4500
// 이름표(price)를 붙인 값(4500)을 한 상자에 담은 것입니다. 이게 기본이에요.

// 2. 객체에서 꺼내기: 변수나 매개변수 자리의 {} (구조 분해)

// const { orderNo, price } = order;

// // 위 한 줄은 아래 두 줄과 같아요
// const orderNo = order.orderNo;
// const price = order.price;
// 1번과 반대로, 상자에서 값을 꺼내 변수로 만듭니다.

// 3. 코드 묶기: 함수의 => 바로 뒤에 오는 {}

// (order) => { return order.price; }
// 이건 객체가 아니라 함수 몸통이에요. 그래서 화살표 함수에서 객체를 바로 반환하려면 ({ ... })처럼 소괄호로 감싸서 "이건 객체야"라고 알려줘야 합니다.

// 이제 main.js를 보면

// 21번 줄에는 2번과 1번이 같이 있어요.
// .map(({ orderNo, amount }) => ({ orderNo, amount }))
// //    └── 꺼내기(2번) ──┘      └── 만들기(1번) ──┘
// 풀어 쓰면 이렇습니다.
// .map((order) => {
//   return { orderNo: order.orderNo, amount: order.amount };
// })
// { orderNo, amount }는 { orderNo: orderNo, amount: amount }의 줄임말이에요.

// 12~15번 줄의 ...order는 "order 안의 내용을 여기에 전부 복사해 줘"라는 뜻입니다.
// { ...order, amount: order.price * order.quantity }
// // 결과: { orderNo: 1, menuName: "열무김치라떼", price: 4500, quantity: 4, amount: 18000 }

// 어떻게 익히면 좋을까

// 줄임 문법을 처음부터 외우지 않아도 돼요. 풀어 쓴 버전으로 먼저 짜고, 익숙해지면 줄여 보세요. 결과는 똑같습니다.

// 이해했는지 확인해 볼까요? 아래 코드의 결과는 무엇이고, 각 {}는 1, 2, 3번 중 무엇일까요?
// const user = { name: "철수", age: 20 };
// const getName = ({ name }) => { return name; };
// console.log(getName(user));
