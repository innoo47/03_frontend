// 새로 고쳐도 남는 장바구니
// 장바구니는 { menuCode, menuName, menuPrice } 객체의 배열이고, localStorage의 'cart' 키에 JSON으로 저장한다.
// 페이지를 열면 저장한 장바구니를 읽어 그린다. 저장한 값이 없으면 빈 배열로 시작한다.
// 담기 버튼: 그 메뉴를 장바구니 끝에 더하고, 저장한 뒤 다시 그린다. (#menus에 핸들러 하나만 등록한다)
// 비우기 버튼: 장바구니를 비우고, 저장한 값을 지운 뒤 다시 그린다.

const KEY = "cart";

// 장바구니 배열을 화면에 그린다. (고치지 않는다)
function render(cart) {
  const $cart = document.querySelector("#cart");
  $cart.replaceChildren(
    ...cart.map((item) => {
      const $li = document.createElement("li");
      $li.textContent = `${item.menuName} ${item.menuPrice.toLocaleString()}원`;
      return $li;
    }),
  );
  const total = cart.reduce((sum, item) => sum + item.menuPrice, 0);
  document.querySelector("#total").textContent =
    `합계 ${total.toLocaleString()}원`;
}

// TODO: 저장한 장바구니를 읽는다. (없으면 빈 배열)
let cart = JSON.parse(localStorage.getItem(KEY)) ?? [];

// TODO: 장바구니를 저장하는 함수를 작성한다.
function save() {
  localStorage.setItem(KEY, JSON.stringify(cart));
}

// TODO: 담기 버튼을 처리한다.
document.querySelector("#menus").addEventListener("click", (e) => {
  const $add = e.target.closest(".add");
  if (!$add) return;

  const $item = $add.closest("li");
  cart.push({
    menuCode: Number($item.dataset.code),
    menuName: $item.dataset.name,
    menuPrice: Number($item.dataset.price),
  });
  save();
  render(cart);
});

// TODO: 비우기 버튼을 처리한다.
document.querySelector("#clear").addEventListener("click", () => {
  cart = [];
  localStorage.removeItem(KEY);
  render(cart);
});

// TODO: 처음 화면을 그린다.
render(cart);
