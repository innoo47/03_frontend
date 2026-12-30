// 6-2 1단계: 의존성 배열 없이 effect를 등록해, 렌더링할 때마다 실행되는 것을 본다.
import { useEffect, useState } from 'react';

function EffectDependency() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. 의존성 배열이 없으면 렌더링할 때마다 실행된다.
  useEffect(() => {
    console.log('배열 없음: 렌더링할 때마다 실행');
  });

  return (
    <div>
      <h1>의존성 배열</h1>
      <p>현재 카운트: {count}</p>
      <button onClick={() => setCount(count + 1)}>카운트 증가</button>
      <hr />
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="글자 입력" />
      <p>현재 텍스트: {text}</p>
    </div>
  );
}

export default EffectDependency;
