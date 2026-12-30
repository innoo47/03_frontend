// 4-5 2단계: 1단계에 더해, 스프레드로 만든 새 객체를 set 함수에 넘긴다.
import { useState } from 'react';

function ObjectState() {
  const [user, setUser] = useState({ name: '홍길동', grade: '일반' });

  // 1. 문제: 같은 객체를 고쳐서 다시 넣으면 React는 바뀐 것이 없다고 보고 다시 그리지 않는다.
  function handleWrongUpgrade() {
    user.grade = '우수';
    setUser(user);
    console.log('객체를 직접 고친 뒤 grade:', user.grade);
  }

  // 2. 해결: 스프레드로 새 객체를 만들고 바꿀 속성만 덮어쓴다.
  function handleRightUpgrade() {
    setUser({ ...user, grade: '우수' });
  }

  return (
    <div>
      <h1>객체 state</h1>
      <p>
        {user.name}님의 등급: {user.grade}
      </p>
      <div>
        <button onClick={handleWrongUpgrade}>우수로 (직접 고치기)</button>
        <button onClick={handleRightUpgrade}>우수로 (새 객체)</button>
      </div>
    </div>
  );
}

export default ObjectState;
