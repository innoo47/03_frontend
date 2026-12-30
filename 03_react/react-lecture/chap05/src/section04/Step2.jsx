// 5-4 2단계: 1단계의 DOM 읽기를 지우고, value에 state를 주고 onChange에서 state를 바꾼다.
import { useState } from 'react';

function ControlledForm() {
  // 1. 입력 칸 하나: value에 state를 주고, onChange에서 그 state를 바꾼다.
  const [nickname, setNickname] = useState('');

  return (
    <div>
      <h1>제어 컴포넌트</h1>

      <h2>1. 입력 칸 하나</h2>
      {/* 입력한 글자를 대문자로 바꿔 state에 넣으면 칸에도 대문자가 나온다. */}
      <input
        value={nickname}
        onChange={(e) => setNickname(e.target.value.toUpperCase())}
        placeholder="영문 별명"
      />
      <p>입력한 별명: {nickname}</p>
    </div>
  );
}

export default ControlledForm;
