// head에서 불러왔지만 defer가 있으므로 HTML을 모두 읽은 뒤에 실행된다.
const $message = document.querySelector('#message');
$message.textContent = 'defer 스크립트가 이 글자를 바꿨다.';
