// 메뉴 삭제와 오류 처리
const API = 'http://localhost:8080';
const form = document.querySelector('#delete-form');
const codeInput = document.querySelector('#menu-code');
const button = form.querySelector('button');
const message = document.querySelector('#message');
const menuList = document.querySelector('#menu-list');

const NETWORK_ERROR = '서버에 연결할 수 없습니다. 실습 API가 켜져 있는지 확인해 주세요.';

// TODO 1: 메뉴 목록을 불러와 #menu-list에 그리는 함수를 작성하고, 페이지가 열리면 부른다.
//   - li 글자 모양: "1. 열무김치라떼 4,500원"
//   - 서버에 연결하지 못하면 #message에 NETWORK_ERROR를 쓰고 error 클래스를 붙인다.

// TODO 2: 폼을 제출하면 아래 순서로 처리한다.
//   1. 페이지가 다시 열리지 않게 기본 동작을 막는다.
//   2. #message에 "삭제하는 중..."을 쓰고, 삭제 버튼을 누를 수 없게 한다.
//   3. DELETE /api/menus/{코드}로 삭제 요청을 보낸다.
//   4. 성공하면 #message에 "7번 메뉴를 삭제했습니다."처럼 쓰고 목록을 다시 불러온다.
//   5. 서버가 오류로 응답하면 "삭제 실패: " 뒤에 서버의 메시지를 쓴다.
//   6. 서버에 연결하지 못하면 NETWORK_ERROR를 쓴다.
//   7. 오류일 때만 #message에 error 클래스를 붙인다.
//   8. 성공하든 실패하든 끝나면 삭제 버튼을 다시 누를 수 있게 한다.
