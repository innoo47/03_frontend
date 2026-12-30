// 8-2 1단계: 이전 방식. 테마 값을 props로 여러 단계에 걸쳐 내려보낸다.
import { useState } from 'react';

// 테마에 따른 색을 돌려준다.
function themeStyle(isDark) {
  return {
    padding: '8px 16px',
    backgroundColor: isDark ? '#222222' : '#eeeeee',
    color: isDark ? 'white' : 'black',
  };
}

function Header({ isDark }) {
  return (
    <header style={themeStyle(isDark)}>
      <h2>오늘의 메뉴</h2>
    </header>
  );
}

function Content({ isDark }) {
  return (
    <main style={themeStyle(isDark)}>
      <p>열무김치라떼 4,500원</p>
    </main>
  );
}

function Footer({ isDark, setIsDark }) {
  return (
    <footer style={themeStyle(isDark)}>
      <button onClick={() => setIsDark(!isDark)}>{isDark ? '밝은 모드로' : '어두운 모드로'}</button>
    </footer>
  );
}

// Page는 isDark를 쓰지 않지만 자식에게 넘기려고 받는다.
function Page({ isDark, setIsDark }) {
  return (
    <div>
      <Header isDark={isDark} />
      <Content isDark={isDark} />
      <Footer isDark={isDark} setIsDark={setIsDark} />
    </div>
  );
}

function PropsDrilling() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div>
      <h1>props로 테마 내려 보내기</h1>
      <Page isDark={isDark} setIsDark={setIsDark} />
    </div>
  );
}

export default PropsDrilling;
