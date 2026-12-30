// 7-4 1단계: 이전 방식. 부모를 다시 그리면 props가 그대로인 자식도 다시 그린다.
import { useState } from 'react';

function PlainButton({ onClick }) {
  console.log('PlainButton을 다시 그렸다');
  return <button onClick={onClick}>useCallback 없이 +1</button>;
}

function MemoCallback() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. 이 함수는 MemoCallback을 그릴 때마다 새로 만들어진다.
  const handlePlainClick = () => {
    setCount((c) => c + 1);
  };

  return (
    <div>
      <h1>memo와 useCallback</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="아무 글자나 입력" />
      <p>입력한 글자: {text}</p>
      <p>카운트: {count}</p>
      <PlainButton onClick={handlePlainClick} />
    </div>
  );
}

export default MemoCallback;
