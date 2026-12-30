import { useEffect, useRef, useState } from 'react';

function OrderNotice() {
  const [status, setStatus] = useState('주문 전');
  // 타이머 id는 화면에 보이지 않으므로 state가 아니라 ref에 보관한다.
  const timerRef = useRef(null);

  function handleOrder() {
    if (timerRef.current !== null) return; // 이미 접수 중이면 타이머를 또 만들지 않는다.
    setStatus('주문 접수 중(3초 뒤 완료)');
    timerRef.current = setTimeout(() => {
      setStatus('주문 접수 완료');
      timerRef.current = null;
    }, 3000);
  }

  function handleCancel() {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    setStatus('주문 취소');
  }

  // 컴포넌트가 화면에서 사라질 때 남은 타이머를 지운다.
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div>
      <h2>타이머 id를 ref에 보관하기</h2>
      <p>상태: {status}</p>
      <button onClick={handleOrder}>주문하기</button>
      <button onClick={handleCancel}>주문 취소</button>
    </div>
  );
}

export default OrderNotice;
