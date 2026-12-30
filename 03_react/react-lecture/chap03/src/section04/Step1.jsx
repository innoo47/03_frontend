// 3-4 1단계: 객체 하나를 menu라는 이름의 props로 통째로 넘긴다.
const menu = { menuName: '한우딸기국밥', menuPrice: 20000, orderableStatus: 'Y' };

// 자식은 menu 객체를 받아 menu.menuName처럼 속성을 꺼낸다.
function MenuCardByObject({ menu }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>{menu.menuName}</h3>
      <p>{menu.menuPrice.toLocaleString()}원</p>
    </div>
  );
}

function SpreadProps() {
  return (
    <div>
      <h1>객체 props와 펼치기</h1>

      <h2>객체를 통째로 넘기기</h2>
      <MenuCardByObject menu={menu} />
    </div>
  );
}

export default SpreadProps;
