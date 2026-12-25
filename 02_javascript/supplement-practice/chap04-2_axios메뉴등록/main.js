// axios로 메뉴 등록하기
const form = document.querySelector('#menu-form');
const message = document.querySelector('#message');
const menuList = document.querySelector('#menu-list');

// 받은 메뉴 배열로 목록을 그린다. (고치지 않는다)
function renderMenus(menus) {
  menuList.replaceChildren(...menus.map(menu => {
    const li = document.createElement('li');
    li.textContent = `${menu.menuCode}. ${menu.menuName} ${menu.menuPrice.toLocaleString()}원`;
    return li;
  }));
}

// TODO 1: 기본 주소가 http://localhost:8080/api인 axios 객체를 만든다.

// TODO 2: 오류를 받아 #message에 쓰고 error 클래스를 붙이는 함수를 작성한다.
//   - 서버가 오류로 응답했으면 "오류 400: (서버가 보낸 message)"
//   - 서버에 연결하지 못했으면 "서버에 연결할 수 없습니다."

// TODO 3: GET /menus로 메뉴 전체를 받아 renderMenus로 그리는 async 함수를 작성한다.
//   - 실패하면 TODO 2의 함수로 오류를 보여 준다.

// TODO 4: 폼을 제출하면 POST /menus로 메뉴를 등록한다.
//   - 페이지가 다시 열리지 않게 한다.
//   - 보낼 객체: menuName(문자열), menuPrice(숫자), categoryCode(숫자), orderableStatus('Y' 또는 'N')
//   - 요청 전에 #message의 error 클래스를 뗀다.
//   - 성공하면 #message에 "22번 「한라봉에이드」 메뉴를 등록했습니다."처럼 쓰고 목록을 다시 불러온다.
//   - 실패하면 TODO 2의 함수로 오류를 보여 준다.

// TODO 5: 페이지가 열리면 목록을 불러온다.
