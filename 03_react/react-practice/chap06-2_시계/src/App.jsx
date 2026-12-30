import { useEffect, useState } from 'react';
import './App.css';

function Clock() {
  const [seconds, setSeconds] = useState(0);

  // TODO: 1초마다 seconds를 1씩 늘리고, 화면에서 사라질 때 타이머를 정리한다.

  return <p className="clock">경과 시간: {seconds}초</p>;
}

function App() {
  // TODO: 시계를 보일지 정하는 state를 만든다.

  return (
    <div>
      <h1>시계</h1>
      <Clock />
      {/* TODO: 버튼을 누르면 시계를 숨기거나 다시 보인다. */}
      <button>시계 숨기기</button>
    </div>
  );
}

export default App;
