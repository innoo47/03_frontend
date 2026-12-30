// 7-1 2단계: 1단계의 id 선택자를 useRef로 바꿔, ref 속성으로 연결한 입력 칸을 받는다.
import { useEffect, useRef, useState } from 'react';

function LoginFocus() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');

  // 1. useRef로 ref 객체를 만든다. 처음 current 값은 null이다.
  const usernameRef = useRef(null);

  // 3. 화면이 그려진 뒤에는 usernameRef.current에 실제 input 요소가 들어 있다.
  useEffect(() => {
    usernameRef.current.focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(`${form.username}님의 로그인 요청을 보냈다.`);
    setForm({ username: '', password: '' });
    // 4. 이벤트 핸들러 안에서도 ref로 요소를 다룰 수 있다.
    usernameRef.current.focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>useRef로 입력 칸에 포커스 주기</h1>
      {/* 2. ref 속성에 ref 객체를 넘기면 React가 이 요소를 current에 넣어 준다. */}
      <input
        ref={usernameRef}
        name="username"
        placeholder="이름"
        value={form.username}
        onChange={handleChange}
      />
      <br />
      <input
        type="password"
        name="password"
        placeholder="비밀번호"
        value={form.password}
        onChange={handleChange}
      />
      <br />
      <button>로그인</button>
      <p>{message}</p>
    </form>
  );
}

export default LoginFocus;
