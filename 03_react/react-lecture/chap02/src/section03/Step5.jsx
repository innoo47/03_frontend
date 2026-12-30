// 2-3 5단계: 4단계에 더해, 태그 사이에 중괄호 주석을 적는다.
function JsxRules() {
  const isLoggedIn = true;

  function handleClick() {
    console.log('버튼을 눌렀다');
  }

  return (
    <div>
      <h1>JSX 문법 규칙</h1>

      {/* 1. 최상위 요소는 하나: 여러 요소는 div나 Fragment(<> </>)로 감싼다. */}
      <div>
        <h2>1. 최상위 요소는 하나</h2>
        <>
          <p>Fragment로 감싼 첫째 문단이다.</p>
          <p>Fragment는 화면에 태그를 남기지 않는다.</p>
        </>
      </div>

      {/* 2. 모든 태그는 닫는다: 내용이 없는 태그는 끝에 /를 붙인다. */}
      <div>
        <h2>2. 모든 태그는 닫는다</h2>
        <input type="text" placeholder="input도 닫는다" />
        <br />
      </div>

      {/* 3. 속성 이름은 camelCase: class → className, for → htmlFor, onclick → onClick */}
      <div>
        <h2>3. 속성 이름은 camelCase</h2>
        <label htmlFor="username">이름</label>
        <input id="username" className="text-input" type="text" />
        <button onClick={handleClick}>눌러 보기</button>
      </div>

      {/* 4. 중괄호에는 식만: if문 대신 삼항 연산자를 쓴다. */}
      <div>
        <h2>4. 중괄호에는 식만</h2>
        {isLoggedIn ? <p>환영합니다! 로그인 상태입니다.</p> : <p>로그인이 필요합니다.</p>}
      </div>

      {/* 5. 주석: 태그 사이에서는 중괄호 안에 쓴다. */}
      <div>
        <h2>5. 주석</h2>
        <p>주석은 {/* 이렇게 */} 중괄호로 감싸서 쓴다.</p>
      </div>
    </div>
  );
}

export default JsxRules;
