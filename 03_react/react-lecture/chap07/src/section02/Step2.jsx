// 7-2 2단계: 1단계에 더해, 타이머 id를 ref에 보관하는 OrderNotice를 아래에 보인다.
import RefValue from './RefValue.jsx';
import OrderNotice from './OrderNotice.jsx';

function Step2() {
  return (
    <>
      <RefValue />
      <hr />
      <OrderNotice />
    </>
  );
}

export default Step2;
