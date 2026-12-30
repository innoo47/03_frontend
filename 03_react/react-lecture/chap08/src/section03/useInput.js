import { useState } from 'react';

// 커스텀 Hook: 이름이 use로 시작하고, 안에서 다른 Hook을 부르는 함수다.
// 입력 칸 하나의 값과 onChange 함수를 함께 돌려준다.
export function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue);

  function onChange(e) {
    setValue(e.target.value);
  }

  return { value, onChange };
}
