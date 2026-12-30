import { useState } from 'react';
import './App.css';

const initialMenus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크'];

function App() {
  const [menus, setMenus] = useState(initialMenus);
  const [keyword, setKeyword] = useState('');
  const [newName, setNewName] = useState('');

  // TODO: 검색 칸과 새 메뉴 이름 칸을 가리킬 ref를 만든다.

  // TODO: 화면이 처음 그려지면 검색 칸에 포커스를 준다.

  function handleMoveToSearch() {
    // TODO: 검색 칸에 포커스를 준다.
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (newName.trim() === '') return;
    setMenus([...menus, newName.trim()]);
    setNewName('');
    // TODO: 새 메뉴 이름 칸에 다시 포커스를 준다.
  }

  const shownMenus = menus.filter((name) => name.includes(keyword));

  return (
    <div className="page">
      <h1>메뉴 찾기</h1>
      <button id="go-search" type="button" onClick={handleMoveToSearch}>
        검색 칸으로 이동
      </button>
      <input
        id="keyword"
        placeholder="메뉴 이름 검색"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <ul>
        {shownMenus.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          id="new-name"
          placeholder="새 메뉴 이름"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button>추가</button>
      </form>
    </div>
  );
}

export default App;
