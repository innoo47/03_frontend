import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  function handleAddOne() {
    setCount(count + 1);
  }

  // TODO: +3 버튼을 누르면 1만 늘어난다. 3이 늘어나도록 고친다.
  function handleAddThree() {
    handleAddOne();
    handleAddOne();
    handleAddOne();
  }

  return (
    <div>
      <h1>수량 더하기</h1>
      <p className="count">수량: {count}</p>
      <button type="button" className="add-one" onClick={handleAddOne}>
        +1
      </button>
      <button type="button" className="add-three" onClick={handleAddThree}>
        +3
      </button>
      <button type="button" className="reset" onClick={() => setCount(0)}>
        처음으로
      </button>
    </div>
  );
}

export default App;
