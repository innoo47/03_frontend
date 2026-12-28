// 장바구니 삭제 버튼
const $cart = document.querySelector("#cart");
const $count = document.querySelector("#count");

// 담은 메뉴 수를 #count에 쓴다. (고치지 않는다)
function updateCount() {
  $count.textContent = `담은 메뉴 ${$cart.children.length}개`;
}

// 「홍어마카롱 담기」 버튼: 장바구니에 li를 하나 더한다. (고치지 않는다)
document.querySelector("#add").addEventListener("click", () => {
  const $li = document.createElement("li");
  $li.dataset.code = 9;

  const $name = document.createElement("span");
  $name.className = "name";
  $name.textContent = "홍어마카롱";

  const $icon = document.createElement("span");
  $icon.className = "icon";
  $icon.textContent = "✕";
  const $remove = document.createElement("button");
  $remove.type = "button";
  $remove.className = "remove";
  $remove.append($icon, " 삭제");

  $li.append($name, $remove);
  $cart.append($li);
  updateCount();
});

// TODO: #cart에 click 핸들러를 하나만 등록해 모든 삭제 버튼을 처리한다.
//   - 클릭한 곳이 삭제 버튼(버튼 안의 아이콘 포함)이 아니면 아무것도 하지 않는다.
//   - 삭제 버튼이 든 li를 지우고 updateCount()를 부른다.
$cart.addEventListener("click", (e) => {
  const $remove = e.target.closest(".remove");
  if (!$remove) return;

  $remove.closest("li")?.remove;
  updateCount();
});
