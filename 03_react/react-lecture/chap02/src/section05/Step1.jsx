// 2-5 1단계: 컴포넌트 세 개를 한 파일에 모두 적는다(이전 방식).
function MenuHeader() {
  return (
    <header>
      <h1>메뉴판</h1>
    </header>
  );
}

function MenuItem() {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>우럭스무디</h3>
      <p>5,000원</p>
    </div>
  );
}

// 컴포넌트가 늘어날수록 이 파일이 길어진다.
function MenuPage() {
  return (
    <main>
      <MenuHeader />
      <MenuItem />
    </main>
  );
}

export default MenuPage;
