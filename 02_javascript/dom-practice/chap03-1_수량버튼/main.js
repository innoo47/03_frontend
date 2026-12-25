// 수량 버튼
// + 버튼을 누르면 수량이 1 늘고, − 버튼을 누르면 1 준다. 수량은 1~10 사이이다.
// 수량이 바뀔 때마다 #qty와 #total(「합계 13,500원」)을 다시 쓴다. 가격은 .card의 data-price이다.
// 수량이 1이면 − 버튼을, 10이면 + 버튼을 disabled로 만든다. (처음 화면에서도 맞아야 한다)

const MIN = 1;
const MAX = 10;
let qty = 1;

// TODO: 필요한 요소를 찾고 가격을 숫자로 읽는다.
const $btn = document.querySelector(".card");
const $qty = document.querySelector("#qty");
const $total = document.querySelector("#total");
const $plus = document.querySelector("#plus");
const $minus = document.querySelector("#minus");

const price = Number($btn.dataset.price);
console.log(price);

// TODO: 화면(#qty, #total, 두 버튼의 disabled)을 지금 수량에 맞게 다시 쓰는 함수를 작성한다.
function replaceState() {
  // 수량 최신화
  $qty.textContent = qty;

  // 합계 최신화
  $total.textContent = `합계 ${(price * qty).toLocaleString()}원`;

  // 수량 최대, 최솟값에 따라 버튼 활성 상태 변경
  $plus.disabled = qty === MAX;
  $minus.disabled = qty === MIN;
}

// TODO: 두 버튼에 click 핸들러를 등록한다.
$plus.addEventListener("click", () => {
  qty++;
  replaceState();
});

$minus.addEventListener("click", () => {
  qty--;
  replaceState();
});

// TODO: 처음 화면을 맞춘다.
replaceState();
