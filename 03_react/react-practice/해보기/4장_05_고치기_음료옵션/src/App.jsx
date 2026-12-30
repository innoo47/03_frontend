import { useState } from 'react';

function App() {
  const [option, setOption] = useState({ size: '보통', ice: true });

  function handleSize(size) {
    option.size = size;
    setOption(option);
  }

  function handleIce() {
    setOption({ ice: !option.ice });
  }

  return (
    <div>
      <h1>음료 옵션</h1>
      <p className="summary">
        크기: {option.size}, 얼음: {option.ice ? '넣음' : '뺌'}
      </p>
      <button className="regular" onClick={() => handleSize('보통')}>
        보통
      </button>{' '}
      <button className="large" onClick={() => handleSize('큰 컵')}>
        큰 컵
      </button>{' '}
      <button className="ice" onClick={handleIce}>
        얼음 넣기·빼기
      </button>
    </div>
  );
}

export default App;
