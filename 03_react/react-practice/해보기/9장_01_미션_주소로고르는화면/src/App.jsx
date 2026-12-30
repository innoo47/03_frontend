function Home() {
  return <h2>오늘의 추천</h2>;
}

function Menus() {
  return <h2>메뉴 목록</h2>;
}

function About() {
  return <h2>가게 소개</h2>;
}

function App() {
  // 1. 지금 주소의 경로(location.pathname)를 읽는다.
  // 2. 경로가 /menus이면 Menus, /about이면 About, 그 밖에는 Home을 page 변수에 담는다.

  return (
    <div>
      <h1>그리디 식당</h1>
      <nav>
        {/* 3. 세 화면으로 가는 링크를 a 태그로 둔다. href는 /, /menus, /about이다. */}
      </nav>
      {/* 4. Home 대신 page 변수에 담은 화면을 보인다. */}
      <Home />
    </div>
  );
}

export default App;
