import { useCart } from '../cart/CartContext.jsx';

function CartPanel() {
  const { cart, dispatch } = useCart();
  const totalPrice = cart.reduce((sum, item) => sum + item.menuPrice * item.orderAmount, 0);

  return (
    <aside id="cart" className="cart">
      <h2>장바구니</h2>
      {cart.length === 0 ? (
        <p className="empty">장바구니가 비어 있습니다.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.menuCode} className="cart-row">
              <span className="cart-name">{item.menuName}</span>
              <div className="amount-box">
                <button
                  type="button"
                  className="amount-button"
                  onClick={() => dispatch({ type: 'decreased', menuCode: item.menuCode })}
                >
                  -
                </button>
                <span>{item.orderAmount}</span>
                <button
                  type="button"
                  className="amount-button"
                  onClick={() => dispatch({ type: 'increased', menuCode: item.menuCode })}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="remove-button"
                onClick={() => dispatch({ type: 'removed', menuCode: item.menuCode })}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="total">합계: {totalPrice.toLocaleString()}원</p>
    </aside>
  );
}

export default CartPanel;
