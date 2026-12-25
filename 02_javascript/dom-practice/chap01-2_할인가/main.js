// 할인가 표시
// 메뉴마다 data-price(가격)와 data-rate(할인율, %)를 읽는다.
// 할인율이 0보다 크면
//   - .sale에 할인가를 「4,050원」처럼 쓴다.
//   - 메뉴 요소에 discount 클래스를 붙인다.
// 할인율이 0이면 .sale에 「할인 없음」을 쓴다.
// 메뉴 요소의 data-sale-price 속성에 할인가를 적는다. (할인이 없으면 원래 가격)
const $menus = document.querySelectorAll(".menu");
// TODO: 메뉴 요소를 모두 찾는다.
// TODO: 메뉴마다 가격과 할인율을 읽어 할인가를 계산하고 화면과 속성에 적는다.
for (const $menu of $menus) {
  const price = Number($menu.dataset.price);
  const rate = Number($menu.dataset.rate);
  const $sale = $menu.querySelector(".sale");

  if (rate) {
    const salePrice = (price * (100 - rate)) / 100;
    $sale.textContent = `${salePrice.toLocaleString()}원`;
    $menu.classList.add("discount");
  } else {
    $sale.textContent = "할인 없음";
    $menu.dataset.salePrice = price;
  }
}
