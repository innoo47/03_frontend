import { useState } from 'react';

const API_URL = 'http://localhost:8080/api';

function App() {
  const [result, setResult] = useState('');

  // 받은 주문 본문을 POST /api/orders로 보내고 응답을 화면에 적는다.
  async function sendOrder(body) {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    setResult(response.ok ? `주문 번호 ${data.orderCode}번으로 접수되었다` : `${response.status} ${data.message}`);
  }

  function handleEmpty() {
    // 1. 메뉴가 하나도 없는 주문 본문으로 sendOrder를 부른다.
  }

  function handleSoldOut() {
    // 2. 주문 불가 메뉴 앙버터김치찜(메뉴 코드 5) 1개를 담은 주문 본문으로 sendOrder를 부른다.
  }

  function handleZero() {
    // 3. 민트미역국(메뉴 코드 7) 0개를 담은 주문 본문으로 sendOrder를 부른다.
  }

  return (
    <div>
      <h1>서버의 주문 검사</h1>
      <button className="empty" onClick={handleEmpty}>빈 주문</button>
      <button className="sold-out" onClick={handleSoldOut}>주문 불가 메뉴 주문</button>
      <button className="zero" onClick={handleZero}>수량 0 주문</button>
      <p className="result">{result}</p>
    </div>
  );
}

export default App;
