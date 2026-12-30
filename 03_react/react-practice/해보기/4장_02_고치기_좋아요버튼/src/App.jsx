import { useState } from 'react';

function App() {
  let [likes, setLikes] = useState(0);

  function handleLike() {
    likes = likes + 1;
  }

  return (
    <div>
      <h1>오늘의 메뉴: 김치찌개</h1>
      <p className="likes">좋아요 {likes}개</p>
      <button className="like" onClick={handleLike}>좋아요</button>
    </div>
  );
}

export default App;
