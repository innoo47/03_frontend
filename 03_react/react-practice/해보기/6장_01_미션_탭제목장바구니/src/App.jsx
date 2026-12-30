// 1. useState와 함께 useEffect도 import한다.
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  // 2. effect에서 브라우저 탭 제목을 「장바구니 2개」 모양으로 바꾼다.

  return (
    <div>
      <h1>장바구니</h1>
      <p className="count">담은 메뉴: {count}개</p>
      <button className="add" onClick={() => setCount(count + 1)}>
        담기
      </button>
    </div>
  );
}

export default App;
