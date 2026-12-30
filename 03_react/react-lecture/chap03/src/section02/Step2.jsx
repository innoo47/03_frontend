// 3-2 2단계: 1단계에 더해, 구조 분해에 기본값을 적는다.
// 1. 매개변수 자리에서 props 객체를 구조 분해하면 props. 없이 이름만 쓸 수 있다.
function Greeting({ name, day }) {
  return (
    <p>
      안녕하세요, {name}님! 오늘은 {day}입니다.
    </p>
  );
}

// 2. 구조 분해에 기본값을 적으면, 부모가 그 값을 넘기지 않았을 때 기본값을 쓴다.
function UserProfile({ name = '손님', age = 20 }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>{name}</h3>
      <p>나이: {age}세</p>
    </div>
  );
}

function PropsDestructuring() {
  return (
    <div>
      <h1>구조 분해와 기본값</h1>

      <h2>구조 분해</h2>
      <Greeting name="홍길동" day="수요일" />

      <h2>기본값</h2>
      {/* name과 age를 모두 넘긴다. */}
      <UserProfile name="신사임당" age={47} />
      {/* age를 넘기지 않으면 기본값 20을 쓴다. */}
      <UserProfile name="강감찬" />
      {/* 아무것도 넘기지 않으면 두 값 모두 기본값을 쓴다. */}
      <UserProfile />
    </div>
  );
}

export default PropsDestructuring;
