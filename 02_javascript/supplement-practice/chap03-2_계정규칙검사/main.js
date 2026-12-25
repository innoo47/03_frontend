// 아이디·비밀번호 규칙 검사
// checkAccount(id, password)는 규칙에 맞지 않는 항목의 안내 문장을 배열로 돌려준다.
// 모두 맞으면 빈 배열을 돌려준다. 안내 문장은 아래 순서대로 넣는다.
//   1. 아이디가 영문 소문자로 시작하고, 영문 소문자와 숫자로만 5~12자가 아니면
//      "아이디는 영문 소문자로 시작하는 영문 소문자·숫자 5~12자여야 합니다."
//   2. 비밀번호가 8~16자가 아니면 "비밀번호는 8~16자여야 합니다."
//   3. 비밀번호에 영문자(대소문자 상관없음)가 없으면 "비밀번호에 영문자를 넣어야 합니다."
//   4. 비밀번호에 숫자가 없으면 "비밀번호에 숫자를 넣어야 합니다."
//   5. 비밀번호에 특수 문자(영문자·숫자·공백이 아닌 글자)가 없으면 "비밀번호에 특수 문자를 넣어야 합니다."
//   6. 비밀번호에 공백 문자가 있으면 "비밀번호에 공백을 넣을 수 없습니다."
//   7. 아이디가 1번 규칙에 맞고, 비밀번호 안에 아이디가 대소문자 상관없이 들어 있으면
//      "비밀번호에 아이디를 넣을 수 없습니다."

// TODO: checkAccount 함수를 작성한다.


// 아래 코드는 고치지 않는다.
const members = [
  { name: '홍길동', id: 'hong1443', password: 'Gil#dong77' },
  { name: '신사임당', id: 'saimdang', password: 'SAIMDANG!2024' },
  { name: '강감찬', id: '1018kang', password: 'kang1018' },
  { name: '유관순', id: 'gwansun', password: '3·1 manse!' },
  { name: '이순신', id: 'sunsin', password: 'Turtle1592$' },
  { name: '장영실', id: 'Jang', password: 'rain' },
];

for (const member of members) {
  const errors = checkAccount(member.id, member.password);
  if (errors.length === 0) {
    console.log(`${member.name}(${member.id}): 통과`);
  } else {
    console.log(`${member.name}(${member.id}): 다시 입력`);
    errors.forEach((error) => console.log(`  - ${error}`));
  }
}
