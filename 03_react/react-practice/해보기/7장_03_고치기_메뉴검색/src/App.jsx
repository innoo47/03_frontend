import { useMemo, useState } from 'react';

const menus = ['열무김치라떼', '생마늘샐러드', '민트미역국', '흑마늘아메리카노', '코다리마늘빵', '우럭스무디'];

function App() {
  const [keyword, setKeyword] = useState('');
  const [likes, setLikes] = useState(0);

  const found = useMemo(() => {
    console.log('메뉴를 걸렀다');
    return menus.filter((menu) => menu.includes(keyword));
  }, []);

  return (
    <div>
      <h1>메뉴 검색</h1>
      <input id="keyword" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="메뉴 이름" />
      <button className="like" onClick={() => setLikes(likes + 1)}>
        좋아요 {likes}
      </button>
      <p className="count">찾은 메뉴 {found.length}개</p>
      <ul>
        {found.map((menu) => (
          <li key={menu}>{menu}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
