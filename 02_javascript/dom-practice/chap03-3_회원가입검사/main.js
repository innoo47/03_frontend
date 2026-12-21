// 회원가입 폼 검사
// 가입 버튼을 누르면(submit) 페이지를 이동하지 않고 아래 순서로 검사한다.
//   아이디: 4~10글자          → #userId-error에 「아이디는 4~10글자로 입력해 주세요.」
//   비밀번호: 8글자 이상       → #userPwd-error에 「비밀번호는 8글자 이상 입력해 주세요.」
//   이메일: @가 들어 있어야 한다 → #email-error에 「이메일에 @를 넣어 주세요.」
// 통과하지 못한 입력 칸에는 invalid 클래스를 붙이고, 통과한 칸은 메시지를 비우고 invalid를 뺀다.
// 하나라도 통과하지 못하면 #result를 비운다.
// 모두 통과하면 폼 값을 모아 #result에 「hong01님, 가입 신청을 받았습니다. (취미 2개)」처럼 쓴다.
// 입력 칸의 글자를 고치면(input 이벤트) 그 칸의 메시지를 비우고 invalid를 뺀다.

const $form = document.querySelector('form');
const $result = document.querySelector('#result');

// TODO: 입력 칸 하나의 검사 결과를 화면에 쓰는 함수를 작성한다. (메시지가 빈 글자이면 통과)

// TODO: submit 이벤트를 처리한다.

// TODO: 입력 칸을 고치면 그 칸의 메시지를 지운다.
