// 7-4 2단계: 1단계에 더해, PlainButton을 memo로 감싼다. 함수 props가 매번 새로 만들어져 여전히 다시 그린다.
import { memo, useState } from 'react';

// memo로 감싼 컴포넌트는 받은 props가 지난번과 같으면 다시 그리지 않는다.
const PlainButton = memo(function PlainButton({ onClick }) {
  console.log('PlainButton을 다시 그렸다');
  return <button onClick={onClick}>useCallback 없이 +1</button>;
});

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
