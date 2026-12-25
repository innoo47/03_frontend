// axios로 가격 수정·삭제하고 카테고리로 거르기
const panel = document.querySelector('#panel');
const categorySelect = document.querySelector('#category');
const message = document.querySelector('#message');
const menuList = document.querySelector('#menu-list');

// 받은 메뉴 배열로 목록을 그린다. (고치지 않는다)
// li마다 data-code에 메뉴 코드, 가격 입력 칸(.price), 가격 수정 버튼(.update), 삭제 버튼(.delete)이 있다.
function renderMenus(menus) {
  menuList.replaceChildren(...menus.map(menu => {
    const li = document.createElement('li');
    li.dataset.code = menu.menuCode;
    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = `${menu.menuName} ${menu.menuPrice.toLocaleString()}원`;
    const price = document.createElement('input');
    price.className = 'price';
    price.type = 'number';
    price.value = menu.menuPrice;
    const update = document.createElement('button');
    update.className = 'update';
    update.textContent = '가격 수정';
    const remove = document.createElement('button');
    remove.className = 'delete';
    remove.textContent = '삭제';
    li.append(name, price, update, remove);
    return li;
  }));
}

// TODO 1: 기본 주소가 http://localhost:8080/api인 axios 객체를 만든다.

// TODO 2: 화면에 그린 메뉴 배열을 담아 둘 변수를 만든다. (PUT에 메뉴 전체를 보낼 때 쓴다)

// TODO 3: 고른 카테고리의 메뉴를 GET /menus로 받아 그리는 async 함수를 작성한다.
//   - 카테고리 조건은 주소에 직접 붙이지 말고 params로 넘긴다. 「전체」이면 조건을 넣지 않는다.

// TODO 4: 요청 하나를 로딩 표시와 함께 처리하는 흐름을 만든다.
//   - 요청 전: #message에 "불러오는 중..."을 쓰고 error 클래스를 떼고, #panel을 disabled로 만든다.
//   - 성공: 목록을 다시 불러와 그리고 #message에 결과 문장을 쓴다.
//       목록만 불러온 경우 "메뉴 21개"
//       가격을 바꾼 경우 "생마늘샐러드 가격을 12,000원에서 12,500원으로 바꿨습니다."
//       삭제한 경우 "민트미역국 메뉴를 삭제했습니다."
//   - 실패: #message에 오류 문장을 쓰고 error 클래스를 붙인다.
//       서버가 오류로 응답했으면 "오류 400: (서버가 보낸 message)"
//       서버에 연결하지 못했으면 "서버에 연결할 수 없습니다."
//   - 성공하든 실패하든 #panel의 disabled를 푼다.

// TODO 5: 카테고리를 바꾸면 목록을 다시 불러온다.

// TODO 6: #menu-list 하나에 클릭 이벤트를 등록한다. (이벤트 위임)
//   - 가격 수정 버튼: 그 줄의 가격 입력 칸 값으로 PUT /menus/{메뉴 코드}를 보낸다. 본문은 메뉴 전체이다.
//   - 삭제 버튼: DELETE /menus/{메뉴 코드}를 보낸다.

// TODO 7: 페이지가 열리면 전체 메뉴를 불러온다.
