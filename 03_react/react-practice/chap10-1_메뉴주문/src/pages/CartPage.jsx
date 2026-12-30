function CartPage() {
  // TODO: useCart로 장바구니 항목과 dispatch를 꺼낸다.
  // TODO: 담긴 메뉴를 표(cart-table)로 보인다. 비어 있으면 「장바구니가 비어 있습니다.」를 보인다.
  // TODO: 줄마다 수량 -·+ 버튼(decrease·increase)과 삭제 버튼(remove)을 둔다.
  // TODO: 합계(total)와 주문하기 버튼(order-button)을 둔다.
  // TODO: 주문하기를 누르면 POST /api/orders를 보내고, 성공하면 장바구니를 비우고 주문 결과 주소로 이동한다.
  // TODO: 주문이 실패하면 서버가 보낸 message를 error 문단에 보인다.
  return (
    <section>
      <h2>장바구니</h2>
    </section>
  );
}

export default CartPage;
