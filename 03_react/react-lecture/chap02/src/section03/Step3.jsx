// 2-3 3단계: 2단계에 더해, className·htmlFor·onClick처럼 camelCase 속성을 쓴다.
function JsxRules() {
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
    </div>
  );
}

export default JsxRules;
