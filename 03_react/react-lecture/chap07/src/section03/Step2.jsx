// 7-3 2단계: 1단계에 더해, 어려운 계산을 useMemo로 감싸 hardNumber가 바뀔 때만 계산한다.
import { useMemo, useState } from 'react';

// 일부러 오래 걸리게 만든 계산이다.
function hardCalculate(number) {
  console.log('어려운 계산을 했다');
  for (let i = 0; i < 300000000; i++) {
    // 아무 일도 하지 않고 반복만 한다.
  }
  return number + 10000;
}

function easyCalculate(number) {
  console.log('쉬운 계산을 했다');
  return number + 1;
}

function Calculator() {
  const [hardNumber, setHardNumber] = useState(1);
  const [easyNumber, setEasyNumber] = useState(1);

  // 1. useMemo 없이 계산하면 쉬운 계산기 숫자만 바꿔도 어려운 계산을 다시 한다.
  // const hardSum = hardCalculate(hardNumber);

  // 2. useMemo는 hardNumber가 바뀔 때만 계산하고, 그 밖에는 기억해 둔 결과를 돌려준다.
  const hardSum = useMemo(() => hardCalculate(hardNumber), [hardNumber]);
  const easySum = easyCalculate(easyNumber);

  return (
    <div>
      <h1>useMemo로 계산 결과 기억하기</h1>
      <h3>어려운 계산기</h3>
      <input type="number" value={hardNumber} onChange={(e) => setHardNumber(Number(e.target.value))} />
      <span> + 10000 = {hardSum}</span>
      <h3>쉬운 계산기</h3>
      <input type="number" value={easyNumber} onChange={(e) => setEasyNumber(Number(e.target.value))} />
      <span> + 1 = {easySum}</span>
    </div>
  );
}

export default Calculator;
