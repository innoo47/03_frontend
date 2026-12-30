import { createContext, useContext, useState } from 'react';

const LangContext = createContext('ko');

function Header() {
  const lang = useContext(LangContext);
  return <h1>{lang === 'ko' ? '오늘의 메뉴' : "Today's Menu"}</h1>;
}

function MenuList() {
  const lang = useContext(LangContext);
  return (
    <ul>
      <li>{lang === 'ko' ? '열무김치라떼' : 'Yeolmu Kimchi Latte'}</li>
      <li>{lang === 'ko' ? '우럭스무디' : 'Rockfish Smoothie'}</li>
    </ul>
  );
}

function Footer() {
  const lang = useContext(LangContext);
  return <footer>{lang === 'ko' ? '영업시간 11:00 ~ 21:00' : 'Open 11:00 ~ 21:00'}</footer>;
}

function App() {
  const [lang, setLang] = useState('ko');

  return (
    <div>
      <button className="lang-toggle" onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}>
        {lang === 'ko' ? 'English' : '한국어'}
      </button>
      <LangContext value={lang}>
        <Header />
        <MenuList />
      </LangContext>
      <Footer />
    </div>
  );
}

export default App;
