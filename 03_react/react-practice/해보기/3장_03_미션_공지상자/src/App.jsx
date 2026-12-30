// 1. Notice 컴포넌트가 children을 props로 받게 한다.
function Notice() {
  return (
    <div className="notice">
      <strong>공지</strong>
      {/* 2. 태그 사이에 넣은 내용이 이 자리에 나오게 한다. */}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>오늘의 메뉴</h1>
      <Notice>
        <p>매주 월요일은 쉽니다.</p>
      </Notice>
      {/* 3. 아래 두 문단을 태그 사이에 넣은 Notice를 하나 더 그린다. */}
      {/* 「우럭스무디는 오후 3시부터 판다.」, 「한우딸기국밥은 하루 20그릇만 판다.」 */}
    </div>
  );
}

export default App;
