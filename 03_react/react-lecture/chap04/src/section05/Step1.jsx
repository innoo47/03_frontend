// 4-5 1단계: state 객체를 직접 고친 뒤 같은 객체를 set 함수에 넘겨 본다(이전 방식).
import { useState } from 'react';

function ObjectState() {
  const [user, setUser] = useState({ name: '홍길동', grade: '일반' });

  // 1. 문제: 같은 객체를 고쳐서 다시 넣으면 React는 바뀐 것이 없다고 보고 다시 그리지 않는다.
  function handleWrongUpgrade() {
    user.grade = '우수';
    setUser(user);
    console.log('객체를 직접 고친 뒤 grade:', user.grade);
  }

  return (
    <div>
      <h1>객체 state</h1>
      <p>
        {user.name}님의 등급: {user.grade}
      </p>
      <div>
        <button onClick={handleWrongUpgrade}>우수로 (직접 고치기)</button>
      </div>
    </div>
  );
}

export default ObjectState;
