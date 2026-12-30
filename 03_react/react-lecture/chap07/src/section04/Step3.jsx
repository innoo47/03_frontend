// 7-4 3단계: 2단계에 더해, useCallback으로 기억한 함수를 받는 CallbackButton을 둔다.
import { memo, useCallback, useState } from 'react';

// memo로 감싼 컴포넌트는 받은 props가 지난번과 같으면 다시 그리지 않는다.
const PlainButton = memo(function PlainButton({ onClick }) {
  console.log('PlainButton을 다시 그렸다');
  return <button onClick={onClick}>useCallback 없이 +1</button>;
});

const CallbackButton = memo(function CallbackButton({ onClick }) {
  console.log('CallbackButton을 다시 그렸다');
  return <button onClick={onClick}>useCallback으로 +1</button>;
});

function MemoCallback() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. 이 함수는 MemoCallback을 그릴 때마다 새로 만들어진다.
  const handlePlainClick = () => {
    setCount((c) => c + 1);
  };

  // 2. useCallback은 의존성 배열의 값이 바뀌지 않으면 지난번 함수를 그대로 돌려준다.
  const handleCallbackClick = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div>
      <h1>memo와 useCallback</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="아무 글자나 입력" />
      <p>입력한 글자: {text}</p>
      <p>카운트: {count}</p>
      <PlainButton onClick={handlePlainClick} />
      <CallbackButton onClick={handleCallbackClick} />
    </div>
  );
}

export default MemoCallback;
