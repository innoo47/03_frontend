// 5-4 3단계: 2단계에 더해, 여러 칸의 값을 객체 state 하나에 두고 칸의 name으로 바꿀 속성을 정한다.
import { useState } from 'react';

const initialForm = { menuName: '', categoryCode: '8', orderable: true };

function ControlledForm() {
  // 1. 입력 칸 하나: value에 state를 주고, onChange에서 그 state를 바꾼다.
  const [nickname, setNickname] = useState('');

  // 2. 여러 칸: 객체 state 하나에 칸마다 속성을 하나씩 둔다.
  const [form, setForm] = useState(initialForm);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    // 칸의 name 속성으로 어느 값을 바꿀지 정한다. 체크박스는 value 대신 checked(true·false)를 읽는다.
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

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

      <h2>2. 여러 칸을 객체 하나로</h2>
      <p>
        <label>
          메뉴 이름 <input name="menuName" value={form.menuName} onChange={handleChange} />
        </label>
      </p>
      <p>
        <label>
          카테고리{' '}
          <select name="categoryCode" value={form.categoryCode} onChange={handleChange}>
            <option value="8">커피</option>
            <option value="9">쥬스</option>
            <option value="10">기타</option>
          </select>
        </label>
      </p>
      <p>
        <label>
          <input type="checkbox" name="orderable" checked={form.orderable} onChange={handleChange} /> 주문 가능
        </label>
      </p>
      <pre>{JSON.stringify(form, null, 2)}</pre>
    </div>
  );
}

export default ControlledForm;
