// 카테고리 고르기와 상세 보기
const API = "http://localhost:8080";
const categorySelect = document.querySelector("#category");
const menuList = document.querySelector("#menu-list");
const detail = document.querySelector("#detail");

// TODO 1: GET /api/categories로 카테고리를 받아 #category에 option을 추가한다.
//   - 상위 카테고리(refCategoryCode가 null)는 메뉴가 없으므로 추가하지 않는다.
//   - option의 value는 카테고리 코드, 글자는 카테고리 이름이다.
async function getJson(path) {
  // api와 path를 조합해서 fetch메소드를 호출해서 리턴하는 것
  const response = await fetch(API + path);
  if (!response.ok)
    throw new Error(`메뉴를 불러오지 못했습니다 (${response.status})`);

  return response.json();
}

async function loadCategories() {
  // getJson 함수 요청하기
  const categories = await getJson("/api/categories");
  console.log("----> ", categories);

  // 카테고리 HTML 직접 안넣고 js코드로 넣기
  for (const c of categories.filter((c) => c.refCategoryCode != null)) {
    const option = document.createElement("option");
    option.value = c.categoryCode;
    option.textContent = c.categoryName;
    categorySelect.append(option);
  }
}

loadCategories();

// TODO 2: 메뉴를 불러와 #menu-list에 그리는 함수를 작성한다.
//   - 카테고리 코드를 받으면 그 카테고리의 메뉴만, 빈 값이면 전체 메뉴를 불러온다.
//   - li의 글자는 "열무김치라떼 4,500원", li에는 메뉴 코드를 data-code로 넣는다.
async function loadMenus(categoryCode) {
  const path = categoryCode
    ? `/api/menus?categoryCode=${categoryCode}`
    : "/api/menus";
  const menus = await getJson(path);
  console.log(menus);

  menuList.replaceChildren(
    ...menus.map((menu) => {
      const li = document.createElement("li");
      li.dataset.code = menu.menuCode;
      li.textContent = `${menu.menuName} ${menu.menuPrice.toLocaleString()}원`;
      return li;
    }),
  );
}

loadMenus("");

// TODO 3: 페이지가 열리면 카테고리 옵션과 전체 메뉴를 불러온다.

// TODO 4: 카테고리를 바꾸면 고른 카테고리의 메뉴를 다시 불러온다.

// TODO 5: 목록의 메뉴를 누르면 GET /api/menus/{메뉴 코드}로 메뉴를 받아 #detail에 보여 준다.
//   - h3에 메뉴 이름, p에 "13,000원 · 주문 불가"(또는 "주문 가능")를 쓴다.
//   - 클릭 이벤트는 #menu-list 하나에 등록한다.
