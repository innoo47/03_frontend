// 2-2 1단계: 태그 사이에 중괄호 표현식으로 변수와 식의 값을 넣는다.
function JsxExpression() {
  const name = "홍길동";
  const age = 30;
  const isAdmin = true;
  const birthYear = 2026 - age;

  const user = {
    name: "신사임당",
    job: "디자이너",
    address: "강원도 강릉시",
  };

  return (
    <div>
      <h1>중괄호 표현식과 속성</h1>

      {/* 1. 중괄호 표현식: 값이 되는 식이면 무엇이든 넣을 수 있다. */}
      <div>
        <h2>중괄호 표현식</h2>
        <p>안녕하세요, {name}님!</p>
        <p>나이: {age}세</p>
        <p>출생년도: {birthYear}년</p>
        <p>관리자 여부: {isAdmin ? "관리자" : "일반 사용자"}</p>
        <p>사용자 직업: {user?.job}</p>
        <p>사용자 주소: {user?.address}</p>
        <p>2 + 3 = {2 + 3}</p>
        <p>가격: {(4500).toLocaleString()}원</p>
      </div>
    </div>
  );
}

export default JsxExpression;
