// 7-1 1단계: 이전 방식. document.querySelector로 id가 username인 입력 칸을 찾아 포커스를 준다.
import { useEffect, useState } from 'react';

function LoginFocus() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');

  // 컴포넌트 함수가 처음 실행될 때는 입력 칸이 아직 화면에 없어서 null이 찍힌다.
  console.log('선택자로 찾은 요소:', document.querySelector('#username'));

  // 화면이 그려진 뒤에는 선택자로 입력 칸을 찾을 수 있다.
  useEffect(() => {
    document.querySelector('#username').focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(`${form.username}님의 로그인 요청을 보냈다.`);
    setForm({ username: '', password: '' });
    // 문서 전체에서 id가 username인 첫 요소를 찾는다.
    document.querySelector('#username').focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>선택자로 입력 칸에 포커스 주기</h1>
      <input
        id="username"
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
