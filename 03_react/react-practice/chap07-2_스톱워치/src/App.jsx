import { useState } from 'react';
import './App.css';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  let timerId = null;

  function handleStart() {
    timerId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  }

  function handleStop() {
    clearInterval(timerId);
  }

  function handleReset() {
    // TODO: 타이머를 멈추고 0초로 되돌린다.
  }

  // TODO: 스톱워치가 화면에서 사라질 때 타이머를 정리한다.

  return (
    <div className="stopwatch">
      <p className="time">경과 시간: {seconds}초</p>
      <button className="start" onClick={handleStart}>시작</button>
      <button className="stop" onClick={handleStop}>정지</button>
      <button className="reset" onClick={handleReset}>초기화</button>
    </div>
  );
}

function App() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <h1>스톱워치</h1>
      <button className="toggle" onClick={() => setVisible(!visible)}>
        {visible ? '스톱워치 숨기기' : '스톱워치 보이기'}
      </button>
      {visible && <Stopwatch />}
    </div>
  );
}

export default App;
