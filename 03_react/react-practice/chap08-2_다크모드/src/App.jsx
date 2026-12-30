import { useState } from 'react';
import Page from './components/Page.jsx';

// TODO: 테마 값을 Context로 나누어 주고, 아래 컴포넌트들의 테마 props를 없앤다.

function App() {
  const [isDark, setIsDark] = useState(false);

  return <Page isDark={isDark} setIsDark={setIsDark} />;
}

export default App;
