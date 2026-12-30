import { themeStyle } from '../theme.js';

function Footer({ isDark, setIsDark }) {
  return (
    <footer style={themeStyle(isDark)}>
      <button onClick={() => setIsDark(!isDark)}>{isDark ? '밝은 모드로' : '어두운 모드로'}</button>
    </footer>
  );
}

export default Footer;
