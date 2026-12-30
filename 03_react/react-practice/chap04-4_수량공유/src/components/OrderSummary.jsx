// TODO: 수량과 가격을 props로 받아 주문 수량과 합계를 보인다.
function OrderSummary() {
  return (
    <div className="summary">
      <h2>주문 내역</h2>
      <p>주문 수량: 0개</p>
      <p className="total">합계: 0원</p>
    </div>
  );
}

export default OrderSummary;
