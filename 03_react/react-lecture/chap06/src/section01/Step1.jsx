// 6-1 1단계: 컴포넌트 함수의 본문이 화면을 그릴 때마다 다시 실행되는 것을 콘솔로 본다.
import { useState } from 'react';

function EffectTiming() {
  const [count, setCount] = useState(0);

  // 컴포넌트 함수의 본문은 화면을 그릴 때마다 실행된다.
  // 여기서 서버에 요청을 보내면, 누를 때마다 요청도 다시 나간다.
  console.log(`렌더링: count = ${count}`);

  return (
    <div>
      <h1>useEffect 실행 시점</h1>
      <p>{count}번 눌렀다</p>
      <button onClick={() => setCount(count + 1)}>누르기</button>
    </div>
  );
}

export default EffectTiming;
