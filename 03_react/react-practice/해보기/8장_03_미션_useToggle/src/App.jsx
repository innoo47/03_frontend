import { useState } from 'react';

// 1. useToggle(처음 값) 커스텀 Hook을 만든다. [지금 값, 값을 뒤집는 함수] 배열을 돌려준다.

function App() {
  // 2. 알레르기 정보와 영양 정보에 useToggle(false)를 하나씩 부른다.

  return (
    <div>
      <h1>열무김치라떼</h1>
      {/* 3. 버튼을 누르면 알레르기 정보가 켜지고 꺼진다. 켜져 있을 때만 아래 문단을 보인다. */}
      <button className="allergy-toggle">알레르기 정보</button>
      <p className="allergy">우유, 대두</p>
      {/* 4. 영양 정보도 같은 방법으로 켜고 끈다. */}
      <button className="nutrition-toggle">영양 정보</button>
      <p className="nutrition">열량 180kcal</p>
    </div>
  );
}

export default App;
