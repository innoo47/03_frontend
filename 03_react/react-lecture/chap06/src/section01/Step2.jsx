// 6-1 2단계: 1단계에 더해, useEffect로 화면을 그린 뒤에 탭 제목을 지금 count에 맞춘다.
import { useEffect, useState } from 'react';

function EffectTiming() {
  const [count, setCount] = useState(0);

  // 1. 컴포넌트 함수의 본문은 화면을 그릴 때마다 실행된다. 여기서는 화면에 쓸 값만 계산한다.
  console.log(`렌더링: count = ${count}`);

  // 2. useEffect에 넘긴 함수(effect)는 React가 화면을 바꾼 뒤에 실행된다.
  //    React 바깥에 있는 것(브라우저 탭 제목)을 지금 state에 맞춘다.
  useEffect(() => {
    document.title = `${count}번 눌렀다`;
    console.log(`effect 실행: 탭 제목을 「${document.title}」로 바꿨다`);
  });

  return (
    <div>
      <h1>useEffect 실행 시점</h1>
      <p>{count}번 눌렀다</p>
      <button onClick={() => setCount(count + 1)}>누르기</button>
    </div>
  );
}

export default EffectTiming;
