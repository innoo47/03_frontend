// 2-3 1단계: 최상위 요소를 하나로 감싸고, Fragment로 문단 둘을 묶는다.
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
    </div>
  );
}

export default JsxRules;
