// 가격 수정하기
const API = 'http://localhost:8080';
const form = document.querySelector('#price-form');
const codeInput = document.querySelector('#menu-code');
const priceInput = document.querySelector('#new-price');
const message = document.querySelector('#message');
const menuList = document.querySelector('#menu-list');

// TODO 1: 메뉴 목록을 불러와 #menu-list에 그리는 함수를 작성하고, 페이지가 열리면 부른다.
//   - li 글자 모양: "1. 열무김치라떼 4,500원"

// TODO 2: 폼을 제출하면 아래 순서로 처리한다.
//   1. 페이지가 다시 열리지 않게 기본 동작을 막는다.
//   2. 입력한 코드의 메뉴를 GET으로 받는다.
//   3. 받은 메뉴에서 가격만 바꾼 객체를 PUT /api/menus/{코드}로 보낸다.
//   4. 성공하면 #message에 "열무김치라떼 가격을 4,500원에서 5,000원으로 바꿨습니다."처럼 쓰고 목록을 다시 불러온다.
//   5. GET이나 PUT이 실패하면 #message에 "수정 실패: " 뒤에 서버의 메시지를 쓰고 error 클래스를 붙인다.
