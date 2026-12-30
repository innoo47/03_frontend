function MenuRow({ menu, onToggle }) {
  console.log('다시 그림:', menu.menuName);

  return (
    <tr>
      <td>{menu.menuName}</td>
      <td>{menu.menuPrice.toLocaleString()}원</td>
      <td>{menu.orderableStatus === 'Y' ? '주문 가능' : '주문 불가'}</td>
      <td>
        <button onClick={() => onToggle(menu.menuCode)}>상태 바꾸기</button>
      </td>
    </tr>
  );
}

export default MenuRow;
