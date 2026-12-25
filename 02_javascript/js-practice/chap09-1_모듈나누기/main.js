// TODO 1: menu.js에서 menus와 formatPrice를 가져온다.
// TODO 2: menu.js가 기본으로 내보낸 함수를 getTotal이라는 이름으로 가져온다.
import getTotal, { menus, formatPrice } from "./menu.js";

// 화면에 글자를 넣는 코드이다. 가져오기를 마친 뒤 아래 세 줄의 주석을 푼다.
document.querySelector("#count").textContent = `메뉴 ${menus.length}개`;
document.querySelector("#first").textContent =
  `${menus[0].menuName} ${formatPrice(menus[0].menuPrice)}`;
document.querySelector("#total").textContent =
  `합계 ${formatPrice(getTotal(menus))}`;
