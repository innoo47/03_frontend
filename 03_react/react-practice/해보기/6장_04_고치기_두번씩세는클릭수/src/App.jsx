import { useEffect, useState } from 'react';

function ClickCounter({ onCount }) {
  useEffect(() => {
    function handleClick() {
      onCount((prev) => prev + 1);
    }
    window.addEventListener('click', handleClick);
  }, [onCount]);

  return <p className="watching">지금 화면 클릭을 세고 있다.</p>;
}

function App() {
  const [total, setTotal] = useState(0);
  const [show, setShow] = useState(true);

  return (
    <div>
      <h1>클릭 수 세기</h1>
      <p className="total">클릭 {total}번</p>
      {show && <ClickCounter onCount={setTotal} />}
      <button className="toggle" onClick={() => setShow(!show)}>
        {show ? '세기 멈추기' : '다시 세기'}
      </button>
      <div className="area">이 상자를 눌러 본다</div>
    </div>
  );
}

export default App;
