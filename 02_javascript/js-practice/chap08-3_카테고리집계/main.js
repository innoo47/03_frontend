// 카테고리별 집계와 중복 제거
// 아래 orders 배열은 고치지 않는다.
const orders = [
  { menuName: "열무김치라떼", category: "커피", price: 4500 },
  { menuName: "흑마늘아메리카노", category: "커피", price: 9000 },
  { menuName: "우럭스무디", category: "기타", price: 5000 },
  { menuName: "열무김치라떼", category: "커피", price: 4500 },
  { menuName: "한우딸기국밥", category: "한식", price: 20000 },
  { menuName: "우럭스무디", category: "기타", price: 5000 },
  { menuName: "홍어마카롱", category: "서양", price: 9000 },
];

// TODO 1: getUniqueMenus(list)는 주문된 메뉴 이름을 중복 없이, 처음 주문된 순서대로 배열에 담아 돌려준다.
function getUniqueMenus(list) {
  return [...new Set(list.map((orders) => orders.menuName))];
}

// TODO 2: sumByCategory(list)는 카테고리를 키로, 그 카테고리의 매출 합계를 값으로 가진 Map을 돌려준다.
function sumByCategory(list) {
  const sales = new Map();
  for (const order of list) {
    const current = sales.get(order.category) ?? 0;
    sales.set(order.category, current + order.price);
  }
  return sales;
}

// TODO 3: rankCategories(sales)는 sumByCategory가 돌려준 Map을 받아
//         매출이 큰 카테고리부터 이름만 배열에 담아 돌려준다. Map은 바꾸지 않는다.
function rankCategories(sales) {
    
}


// 아래 코드는 고치지 않는다.
const uniqueMenus = getUniqueMenus(orders);
console.log(`주문된 메뉴 ${uniqueMenus.length}종: ${uniqueMenus.join(", ")}`);

const sales = sumByCategory(orders);
console.log(`카테고리 ${sales.size}개`);
for (const [category, total] of sales) {
  console.log(`${category}: ${total.toLocaleString("ko-KR")}원`);
}
console.log(`매출 순위: ${rankCategories(sales).join(", ")}`);
console.log(`커피 매출: ${sales.get("커피")}`);
