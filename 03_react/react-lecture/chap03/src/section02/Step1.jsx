// 3-2 1단계: 매개변수 자리에서 props 객체를 구조 분해한다.

// props 객체에서 name과 day를 꺼내면 props. 없이 이름만 쓸 수 있다.
function Greeting({ name, day }) {
  return (
    <p>
      안녕하세요, {name}님! 오늘은 {day}입니다.
    </p>
  );
}

function PropsDestructuring() {
  return (
    <div>
      <h1>구조 분해와 기본값</h1>

      <h2>구조 분해</h2>
      <Greeting name="홍길동" day="수요일" />
    </div>
  );
}

export default PropsDestructuring;
