import { useState } from 'react';

const firstMenus = [
  { menuCode: 1, menuName: '열무김치라떼' },
  { menuCode: 2, menuName: '우럭스무디' },
];

function MenuRow({ menuName }) {
  const [liked, setLiked] = useState(false);

  return (
    <li className={liked ? 'liked' : ''}>
      {menuName} <button className="like" onClick={() => setLiked(!liked)}>{liked ? '찜 취소' : '찜'}</button>
    </li>
  );
}

function App() {
  const [menus, setMenus] = useState(firstMenus);

  function handleAdd() {
    setMenus([{ menuCode: 3, menuName: '생갈치쉐이크' }, ...menus]);
  }

  return (
    <div>
      <h1>찜 목록</h1>
      <button className="add" onClick={handleAdd} disabled={menus.length > 2}>
        맨 앞에 추가
      </button>
      <ul>
        {menus.map((menu, index) => (
          <MenuRow key={index} menuName={menu.menuName} />
        ))}
      </ul>
    </div>
  );
}

export default App;
