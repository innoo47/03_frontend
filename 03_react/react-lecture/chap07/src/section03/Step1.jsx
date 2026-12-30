// 7-3 1단계: 이전 방식. useMemo 없이 그릴 때마다 두 계산을 모두 다시 한다.
import { useState } from 'react';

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
  const hardSum = hardCalculate(hardNumber);
  const easySum = easyCalculate(easyNumber);

  return (
    <div>
      <h1>그릴 때마다 계산하기</h1>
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
