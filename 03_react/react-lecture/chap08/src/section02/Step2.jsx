// 8-2 2단계: 1단계의 props 대신 Context로 테마를 나누어 주고, 필요한 컴포넌트가 useContext로 읽는다.
import { createContext, useContext, useState } from 'react';

// 1. Context를 만든다. 괄호 안 값은 Provider 밖에서 읽었을 때 받는 기본값이다.
const ThemeContext = createContext(null);

function themeStyle(isDark) {
  return {
    padding: '8px 16px',
    backgroundColor: isDark ? '#222222' : '#eeeeee',
    color: isDark ? 'white' : 'black',
  };
}

// 3. 값이 필요한 컴포넌트에서 useContext로 읽는다.
function Header() {
  const { isDark } = useContext(ThemeContext);
  return (
    <header style={themeStyle(isDark)}>
      <h2>오늘의 메뉴</h2>
    </header>
  );
}

function Content() {
  const { isDark } = useContext(ThemeContext);
  return (
    <main style={themeStyle(isDark)}>
      <p>열무김치라떼 4,500원</p>
    </main>
  );
}

function Footer() {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  return (
    <footer style={themeStyle(isDark)}>
      <button onClick={toggleTheme}>{isDark ? '밝은 모드로' : '어두운 모드로'}</button>
    </footer>
  );
}

// Page는 이제 테마 props를 받지 않는다.
function Page() {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

function ContextTheme() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    setIsDark(!isDark);
  }

  // 2. Context로 감싸고 value에 값을 넘기면 안쪽 모든 컴포넌트가 이 값을 읽을 수 있다.
  return (
    <div>
      <h1>Context로 테마 나누어 쓰기</h1>
      <ThemeContext value={{ isDark, toggleTheme }}>
        <Page />
      </ThemeContext>
    </div>
  );
}

export default ContextTheme;
