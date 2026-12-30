import { themeStyle } from '../theme.js';

function Header({ isDark }) {
  return (
    <header style={themeStyle(isDark)}>
      <h1>오늘의 메뉴</h1>
    </header>
  );
}

export default Header;
