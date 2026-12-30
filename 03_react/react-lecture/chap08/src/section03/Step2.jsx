// 8-3 2단계: 1단계에서 입력 칸마다 되풀이한 state와 onChange를 커스텀 Hook useInput으로 묶는다.
import { useInput } from './useInput.js';

function SignupForm() {
  // 1. Hook을 부를 때마다 state가 따로 만들어진다.
  const name = useInput();
  const email = useInput();
  const phone = useInput('010-');

  return (
    <div>
      <h1>커스텀 Hook으로 입력 칸 다루기</h1>
      <label>
        이름 <input value={name.value} onChange={name.onChange} />
      </label>
      <br />
      {/* 2. 돌려받은 객체의 속성 이름이 value, onChange이므로 펼쳐서 넘길 수도 있다. */}
      <label>
        이메일 <input type="email" {...email} />
      </label>
      <br />
      <label>
        전화번호 <input {...phone} />
      </label>
      <p>이름: {name.value}</p>
      <p>이메일: {email.value}</p>
      <p>전화번호: {phone.value}</p>
    </div>
  );
}

export default SignupForm;
