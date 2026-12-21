// 화면을 그리는 함수를 모은 모듈
const message = document.querySelector('#message');
const count = document.querySelector('#count');
const menuList = document.querySelector('#menu-list');

const NETWORK_ERROR = '서버에 연결할 수 없습니다. 실습 API가 켜져 있는지 확인해 주세요.';

// TODO 1: renderCategoryOptions(select, categories)를 작성하고 내보낸다.
//   - 상위 카테고리가 있는 카테고리만 option으로 추가한다. (value: 코드, 글자: 이름)

// TODO 2: renderMenus(menus, categories)를 작성하고 내보낸다.
//   - #count에 "메뉴 21개"처럼 개수를 쓴다.
//   - 메뉴마다 li를 만든다. li에는 data-code로 메뉴 코드를 넣는다.
//   - li 안에는 아래 네 요소를 차례로 넣는다.
//       span.info        "열무김치라떼 · 커피 · 4,500원" (주문할 수 없으면 " (주문 불가)"를 붙이고 sold-out 클래스)
//       input.price-input (type number, placeholder "새 가격")
//       button 저장 (data-action="save")
//       button 삭제 (data-action="delete")

// TODO 3: showMessage(text)와 showError(error)를 작성하고 내보낸다.
//   - showMessage는 #message에 글자를 쓰고 error 클래스를 지운다.
//   - showError는 TypeError이면 NETWORK_ERROR를, 아니면 오류 메시지를 쓰고 error 클래스를 붙인다.
