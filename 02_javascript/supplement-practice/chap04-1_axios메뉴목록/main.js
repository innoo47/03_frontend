// axios로 메뉴 목록 불러오기
const categorySelect = document.querySelector('#category');
const message = document.querySelector('#message');
const menuList = document.querySelector('#menu-list');

// TODO 1: 기본 주소가 http://localhost:8080/api인 axios 객체를 만든다.

// TODO 2: loadMenus(categoryCode) 함수를 async 함수로 작성한다.
//   - 요청 전에 #message에 "불러오는 중..."을 쓰고 error 클래스를 뗀다.
//   - GET /menus로 주문할 수 있는 메뉴(orderableStatus가 'Y')만 받는다.
//   - categoryCode가 빈 문자열이 아니면 그 카테고리의 메뉴만 받는다.
//   - 조건은 주소에 직접 붙이지 말고 axios의 params로 넘긴다.
//   - 받은 메뉴로 li를 만들어 #menu-list를 바꾼다. 글자 모양: "열무김치라떼 4,500원"
//   - #message에 "메뉴 17개"처럼 받은 메뉴의 개수를 쓴다.
//   - 실패하면 #menu-list를 비우고, #message에 오류 문장을 쓰고 error 클래스를 붙인다.
//       서버가 오류로 응답했으면 "오류 404: (서버가 보낸 message)"
//       서버에 연결하지 못했으면 "서버에 연결할 수 없습니다."

// TODO 3: 페이지가 열리면 전체 메뉴를 불러오고, 카테고리를 바꾸면 고른 카테고리로 다시 불러온다.
