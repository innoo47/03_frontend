// 2-4 2단계: 1단계의 복사한 HTML을 Header·MenuItem·Footer 컴포넌트로 바꾸고 합성한다.
// 컴포넌트는 화면 조각을 돌려주는 함수다. 이름은 대문자로 시작한다.
function Header() {
  return (
    <header>
      <h1>오늘의 메뉴</h1>
    </header>
  );
}

function MenuItem() {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>열무김치라떼</h3>
      <p>4,500원</p>
    </div>
  );
}

function Footer() {
  return <footer>메뉴는 매일 바뀝니다.</footer>;
}

// 컴포넌트 안에서 다른 컴포넌트를 태그처럼 쓴다(합성). 같은 컴포넌트를 여러 번 쓸 수 있다.
function ComponentIntro() {
  return (
    <div>
      <Header />
      <MenuItem />
      <MenuItem />
      <Footer />
    </div>
  );
}

export default ComponentIntro;
