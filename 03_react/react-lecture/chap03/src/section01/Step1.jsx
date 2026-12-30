// 3-1 1단계: 이전 방식. 메뉴 이름과 가격을 컴포넌트 안에 직접 적는다.

// 이름과 가격이 컴포넌트 안에 고정되어 있다.
function MenuCard() {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>열무김치라떼</h3>
      <p>4,500원</p>
    </div>
  );
}

// 같은 MenuCard를 세 번 써도 세 카드의 내용이 모두 같다.
function HardcodedMenu() {
  return (
    <div>
      <h1>값을 컴포넌트 안에 적기</h1>
      <MenuCard />
      <MenuCard />
      <MenuCard />
    </div>
  );
}

export default HardcodedMenu;
