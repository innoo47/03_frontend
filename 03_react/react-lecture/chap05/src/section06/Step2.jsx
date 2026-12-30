// 5-6 2단계: 1단계에 더해, form 없이 onKeyDown으로 태그 칸의 Enter를 받는다.
import { useState } from 'react';

function SubmitAndEnter() {
  const [request, setRequest] = useState('');
  const [requests, setRequests] = useState([]);
  const [tag, setTag] = useState('');
  const [tags, setTags] = useState([]);

  // 1. form의 onSubmit: 버튼 클릭과 입력 칸의 Enter를 함수 하나로 받는다.
  function handleSubmit(e) {
    e.preventDefault(); // 폼 제출로 페이지가 새로 고쳐지는 것을 막는다.
    if (request.trim() === '') return;
    setRequests([...requests, { id: Date.now(), text: request.trim() }]); // 지금 시각(밀리초)을 id로 쓴다.
    setRequest('');
  }

  // 2. form 없이 Enter를 직접 받는다. 한글을 조합하는 중에 누르면 두 번 실행될 수 있다.
  function handleKeyDown(e) {
    if (e.key !== 'Enter') return;
    if (tag.trim() === '') return;
    setTags([...tags, { id: Date.now(), text: tag.trim() }]);
    setTag('');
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

      <h2>2. onKeyDown과 isComposing</h2>
      <input
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="태그를 쓰고 Enter"
      />
      <p>
        {tags.map((t) => (
          <span key={t.id}>#{t.text} </span>
        ))}
      </p>
    </div>
  );
}

export default SubmitAndEnter;
