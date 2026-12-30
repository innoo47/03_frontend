import './App.css';

function App() {
  // TODO: 고른 카테고리 이름을 state로 만든다. 처음 값은 '없음'이다.
  const selected = '없음';

  return (
    <div>
      <h1>카테고리</h1>
      <div className="category-buttons">
        {/* TODO: 버튼을 누르면 그 카테고리 이름을 state에 넣는다. 고른 버튼에는 active 클래스를 붙인다. */}
        <button type="button">식사</button>
        <button type="button">음료</button>
        <button type="button">디저트</button>
      </div>
      <p className="selected">선택한 카테고리: {selected}</p>
    </div>
  );
}

export default App;
