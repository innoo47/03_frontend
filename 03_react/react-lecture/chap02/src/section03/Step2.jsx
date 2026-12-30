// 2-3 2단계: 1단계에 더해, 내용이 없는 태그를 />로 닫는다.
function JsxRules() {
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
    </div>
  );
}

export default JsxRules;
