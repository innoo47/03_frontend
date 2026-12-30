// 5-6 1단계: form의 onSubmit으로 버튼 클릭과 Enter를 함수 하나로 받는다.
import { useState } from 'react';

function SubmitAndEnter() {
  const [request, setRequest] = useState('');
  const [requests, setRequests] = useState([]);

  // 1. form의 onSubmit: 버튼 클릭과 입력 칸의 Enter를 함수 하나로 받는다.
  function handleSubmit(e) {
    e.preventDefault(); // 폼 제출로 페이지가 새로 고쳐지는 것을 막는다.
    if (request.trim() === '') return;
    setRequests([...requests, { id: Date.now(), text: request.trim() }]); // 지금 시각(밀리초)을 id로 쓴다.
    setRequest('');
  }

  return (
    <div>
      <h1>폼 제출과 Enter</h1>

      <h2>1. form과 onSubmit</h2>
      <form onSubmit={handleSubmit}>
        <input value={request} onChange={(e) => setRequest(e.target.value)} placeholder="요청 사항" />
        <button>추가</button>
      </form>
      <ul>
        {requests.map((r) => (
          <li key={r.id}>{r.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default SubmitAndEnter;
