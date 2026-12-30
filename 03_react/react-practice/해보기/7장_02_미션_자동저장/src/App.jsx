import { useRef, useState } from 'react';

function App() {
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState('');
  // 1. 타이머 id를 보관할 ref를 만든다.

  function handleChange(e) {
    setNote(e.target.value);
    // 2. 이미 걸어 둔 타이머가 있으면 지운다.
    // 3. 1초 뒤에 지금 입력한 글자를 saved에 넣는 타이머를 걸고, 타이머 id를 ref에 보관한다.
  }

  return (
    <div>
      <h1>주문 요청 사항</h1>
      <textarea id="note" value={note} onChange={handleChange} placeholder="요청 사항을 적는다" />
      <p className="saved">{saved === '' ? '저장한 요청 사항 없음' : `저장됨: ${saved}`}</p>
    </div>
  );
}

export default App;
