// 6-2 3단계: 2단계에 더해, 의존성 배열에 text를 넣어 text가 바뀔 때만 실행되는 effect를 둔다.
import { useEffect, useState } from 'react';

function EffectDependency() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. 의존성 배열이 없으면 렌더링할 때마다 실행된다.
  useEffect(() => {
    console.log('배열 없음: 렌더링할 때마다 실행');
  });

  // 2. 빈 배열이면 처음 화면에 나타난 뒤 한 번만 실행된다.
  useEffect(() => {
    console.log('빈 배열: 처음 한 번만 실행');
  }, []);

  // 3. 배열에 값을 넣으면 그 값이 지난 렌더링과 달라졌을 때만 실행된다.
  useEffect(() => {
    console.log(`[text]: text가 바뀌어 실행 → "${text}"`);
  }, [text]);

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
