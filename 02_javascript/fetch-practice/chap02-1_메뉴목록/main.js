// 메뉴 목록 불러오기
const API = "http://localhost:8080";
const count = document.querySelector("#count");
const menuList = document.querySelector("#menu-list");

// TODO 1: loadMenus 함수를 async 함수로 작성한다.
//   - GET /api/menus로 메뉴 배열을 받는다.
//   - 응답이 성공이 아니면 오류를 던진다.
async function loadMenus() {
  const response = await fetch(`${API}/api/menus`);
  // 여기에서 리턴받으면 respose.ok를 체크해야 한다
  if (!response.ok)
    throw new Error(`메뉴를 불러오지 못했습니다 (${response.status})`);

  return response.json(); // JSON string -> javascript object
}

// TODO 2: 받은 메뉴로 li를 만들어 #menu-list에 넣는다.
//   - 글자 모양: "열무김치라떼 4,500원"
//   - 주문할 수 없는 메뉴(orderableStatus가 'N')는 뒤에 " (주문 불가)"를 붙인다.
function renderMenus(menus) {
  const items = menus.map((menu) => {
    const li = document.createElement("li");
    const soldOut = menu.orderableStatus === "N" ? " (주문불가)" : "";
    li.textContent = `${menu.menuName} ${menu.menuPrice.toLocaleString()}원 ${soldOut}`;

    return li;
  });
  menuList.replaceChildren(...items);
  count.textContent = `메뉴 ${menus.length}개`;
}

loadMenus()
  .then(renderMenus)
  .catch((error) => {
    count.textContent = error.message;
  });

// TODO 3: #count에 "메뉴 21개"처럼 받은 메뉴의 개수를 쓴다.
