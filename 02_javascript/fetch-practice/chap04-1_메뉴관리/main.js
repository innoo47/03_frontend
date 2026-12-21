// 메뉴 관리 화면: 이벤트를 연결하고 api.js와 render.js의 함수를 부른다.
// TODO 1: api.js와 render.js에서 필요한 함수를 가져온다.

const form = document.querySelector('#menu-form');
const filter = document.querySelector('#filter');
const formCategory = document.querySelector('#form-category');
const menuList = document.querySelector('#menu-list');

let categories = [];   // 카테고리 이름을 찾을 때 쓴다.
let menus = [];        // 지금 화면에 보이는 메뉴이다. 가격을 수정할 때 쓴다.

// TODO 2: loadMenus()를 작성한다.
//   - 지금 고른 카테고리(filter.value)의 메뉴를 받아 menus에 담고 목록을 그린다.

// TODO 3: init()을 작성하고 부른다.
//   - 카테고리를 받아 categories에 담고 두 선택 목록(filter, formCategory)에 옵션을 추가한다.
//   - 메뉴 목록을 불러온다.
//   - 실패하면 오류를 메시지 칸에 보여 준다.

// TODO 4: 카테고리를 바꾸면 목록을 다시 불러온다.

// TODO 5: 등록 폼을 제출하면 메뉴를 등록한다.
//   - 성공: "22번 「한라봉에이드」 메뉴를 등록했습니다." → 폼 비우기 → 목록 다시 불러오기

// TODO 6: 목록의 저장·삭제 버튼을 #menu-list 한 곳에서 처리한다.
//   - 저장: 그 메뉴의 가격만 바꿔 수정한다. 성공하면 "열무김치라떼 가격을 5,000원으로 바꿨습니다."
//   - 삭제: 그 메뉴를 삭제한다. 성공하면 "21번 메뉴를 삭제했습니다."
//   - 둘 다 성공하면 목록을 다시 불러온다.
