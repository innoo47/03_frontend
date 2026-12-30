// 2-2 3단계: 2단계에 더해, style 속성에 객체를 넘겨 인라인 스타일을 준다.
import './JsxExpression.css';

function JsxExpression() {
  const name = '홍길동';
  const age = 30;
  const isAdmin = true;
  const birthYear = 2026 - age;

  const user = {
    name: '신사임당',
    job: '디자이너',
    address: '강원도 강릉시',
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
        <p>관리자 여부: {isAdmin ? '관리자' : '일반 사용자'}</p>
        <p>사용자 직업: {user.job}</p>
        <p>사용자 주소: {user.address}</p>
        <p>2 + 3 = {2 + 3}</p>
        <p>가격: {(4500).toLocaleString()}원</p>
      </div>

      {/* 2. 속성: 문자열은 따옴표, 계산한 값은 중괄호로 넘긴다. */}
      <div>
        <h2>속성</h2>
        <div className="user-info">
          <p>className은 HTML의 class 속성을 대신한다.</p>
        </div>
        <input type="text" placeholder={`${name}님의 정보를 입력하세요`} disabled={isAdmin} />
      </div>

      {/* 3. 인라인 스타일: style에는 문자열이 아니라 객체를 넘기고, 속성 이름은 camelCase로 쓴다. */}
      <div>
        <h2>인라인 스타일</h2>
        <p
          style={{
            color: isAdmin ? 'blue' : 'black',
            fontWeight: 'bold',
            fontSize: '16px',
          }}
        >
          스타일은 객체 형태로 지정한다.
        </p>
      </div>
    </div>
  );
}

export default JsxExpression;
