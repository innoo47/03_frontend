// 6-4 1단계: 이전 방식. 정리 함수 없이 resize 핸들러를 등록만 한다.
import { useEffect, useState } from 'react';

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);
    console.log('resize 이벤트 등록');
    // 정리 함수가 없어서, 컴포넌트가 사라져도 핸들러는 window에 남는다.
  }, []);

  return <p>창 너비: {width}px</p>;
}

function ResizeCleanup() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h1>정리 함수</h1>
      <p>브라우저 창 크기를 바꿔 본 뒤 「숨기기」를 누르고 콘솔을 본다.</p>
      {show && <WindowWidth />}
      <button onClick={() => setShow(!show)}>{show ? '숨기기' : '보이기'}</button>
    </div>
  );
}

export default ResizeCleanup;
