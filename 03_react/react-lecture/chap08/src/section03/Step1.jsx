// 8-3 1단계: 이전 방식. 입력 칸마다 state 한 줄과 onChange 함수 하나를 되풀이해 만든다.
import { useState } from 'react';

function SignupForm() {
  // 입력 칸이 늘면 거의 같은 코드가 그만큼 늘어난다.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('010-');

  const handleName = (e) => setName(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);
  const handlePhone = (e) => setPhone(e.target.value);

  return (
    <div>
      <h1>입력 칸마다 state 만들기</h1>
      <label>
        이름 <input value={name} onChange={handleName} />
      </label>
      <br />
      <label>
        이메일 <input type="email" value={email} onChange={handleEmail} />
      </label>
      <br />
      <label>
        전화번호 <input value={phone} onChange={handlePhone} />
      </label>
      <p>이름: {name}</p>
      <p>이메일: {email}</p>
      <p>전화번호: {phone}</p>
    </div>
  );
}

export default SignupForm;
