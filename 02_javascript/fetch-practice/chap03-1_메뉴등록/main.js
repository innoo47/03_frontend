// 메뉴 등록하기
const API = "http://localhost:8080";
const form = document.querySelector("#menu-form");
const message = document.querySelector("#message");
const menuList = document.querySelector("#menu-list");

// TODO 1: 메뉴 목록을 불러와 #menu-list에 그리는 함수를 작성하고, 페이지가 열리면 부른다.
//   - li 글자 모양: "1. 열무김치라떼 4,500원"
async function getJson() {
  const response = await fetch(`${API}/api/menus/`);
  if (!response.ok) throw new Error(`에러: ${response.status}`);

  return response.json();
}

async function loadMenus() {
  const menus = await getJson();
  console.log(menus);
  menuList.replaceChildren(
    ...menus.map((menu) => {
      const li = document.createElement("li");
      li.textContent = `${menu.menuCode}. ${menu.menuName} ${menu.menuPrice.toLocaleString()}원`;
      return li;
    }),
  );
}

loadMenus();

// TODO 2: 폼을 제출하면 아래 순서로 처리한다.
//   1. 페이지가 다시 열리지 않게 기본 동작을 막는다.
//   2. 폼의 값을 객체로 모은다. 가격과 카테고리 코드는 숫자로 바꾼다.
//   3. POST /api/menus로 등록 요청을 보낸다.
//   4. 성공하면 #message에 "22번 「한라봉에이드」 메뉴를 등록했습니다."처럼 쓰고, 폼을 비우고, 목록을 다시 불러온다.
//   5. 실패하면 #message에 "등록 실패: " 뒤에 서버의 메시지를 쓰고 error 클래스를 붙인다.

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const menu = Object.fromEntries(new FormData(form));
  menu.menuPrice = Number(menu.menuPrice);
  menu.categoryCode = Number(menu.categoryCode);

  const response = await fetch(`${API}/api/menus`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(menu),
  });

  const data = await response.json();

  if (!response.ok) {
    message.textContent = `등록 실패: ${data.message}`;
    message.classList.add("error");
    return;
  }

  message.textContent = `${data.menuCode}번 ${data.menuName} 메뉴를 등록했습니다`;
  message.classList.remove("error");
  form.reset();
  loadMenus();
});
