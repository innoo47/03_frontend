// 5-1 2단계: 1단계에 더해, 중괄호 안에서 바로 map을 부른다.
const menus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
  { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000 },
];

function MenuList() {
  // 1. map은 배열의 값 하나하나를 JSX 요소 하나로 바꾼 새 배열을 돌려준다.
  const items = menus.map((menu) => (
    <li key={menu.menuCode}>
      {menu.menuName} {menu.menuPrice.toLocaleString()}원
    </li>
  ));

  return (
    <div>
      <h1>배열을 목록으로 그리기</h1>

      <h2>변수에 담은 요소 배열</h2>
      <ul>{items}</ul>

      {/* 2. 보통은 중괄호 안에서 바로 map을 부른다. */}
      <h2>중괄호 안에서 바로 map</h2>
      <ul>
        {menus.map((menu) => (
          <li key={menu.menuCode}>{menu.menuName}</li>
        ))}
      </ul>
    </div>
  );
}

export default MenuList;
