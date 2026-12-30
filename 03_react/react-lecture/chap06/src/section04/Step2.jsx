// 6-4 2단계: 1단계에 더해, effect가 정리 함수를 돌려주어 사라질 때 resize 핸들러를 지운다.
import { useEffect, useState } from 'react';

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);
    console.log('resize 이벤트 등록');

    // 정리 함수: 컴포넌트가 화면에서 사라질 때(그리고 effect를 다시 실행하기 전에) React가 부른다.
    return () => {
      window.removeEventListener('resize', handleResize);
      console.log('resize 이벤트 해제');
    };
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
