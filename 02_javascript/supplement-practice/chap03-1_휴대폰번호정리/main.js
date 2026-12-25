// 휴대폰 번호 정리하기
// 회원들이 휴대폰 번호를 여러 모양으로 입력했다.
// formatPhone(text)는 입력한 글자를 받아 다음처럼 돌려준다.
//   - 공백과 하이픈(-)은 모두 지운다.
//   - 남은 글자가 010과 숫자 8개이면 "010-1234-5678" 모양으로 하이픈을 넣어 돌려준다.
//   - 그렇지 않으면 null을 돌려준다.

// TODO: formatPhone 함수를 작성한다.


// 아래 코드는 고치지 않는다.
const members = [
  { name: '홍길동', phone: '010-1234-5678' },
  { name: '신사임당', phone: '010 9876 5432' },
  { name: '강감찬', phone: '01055556666' },
  { name: '유관순', phone: '010-123-4567' },
  { name: '이순신', phone: '011-1234-5678' },
  { name: '세종', phone: '010-1234-567a' },
  { name: '장영실', phone: ' 010-2468-1357 ' },
];

for (const member of members) {
  const phone = formatPhone(member.phone);
  if (phone === null) {
    console.log(`${member.name}: 잘못된 번호 (${member.phone})`);
  } else {
    console.log(`${member.name}: ${phone}`);
  }
}
