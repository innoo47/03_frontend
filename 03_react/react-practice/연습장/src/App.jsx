import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>오늘의 메뉴: 열무김치라떼</h1>
      {/* 1. 버튼 글자를 「좋아요 0」 모양으로 바꾼다. */}
      <button className="like" onClick={() => setCount((count) => count + 1)}>
        좋아요 {count}
      </button>
      {/* 2. 버튼 아래에 「0명이 이 메뉴를 좋아한다.」 문단을 넣는다. */}
      <p>{count}명이 이 메뉴를 좋아한다.</p>
    </div>
  );
}

export default App;
