import './App.css';

// 처음 메뉴 값. 되돌리기를 누르면 이 값으로 돌아간다.
const initialMenu = { menuName: '우럭스무디', menuPrice: 5000 };

function App() {
  // TODO: 메뉴 객체 하나를 state로 만든다.
  const menu = initialMenu;

  // TODO: 이름 입력, 가격 입력, 되돌리기 버튼의 핸들러를 만든다.
  // TODO: 지금 메뉴가 처음 값과 다른지 계산해, 다르면 미리 보기 아래에 수정됨 문구를 보인다.

  return (
    <div className="editor">
      <h1>메뉴 수정</h1>
      <label>
        이름 <input id="menu-name" type="text" />
      </label>
      <label>
        가격 <input id="menu-price" type="number" />
      </label>
      <button type="button" className="reset">
        되돌리기
      </button>

      <div className="preview">
        <h3>{menu.menuName}</h3>
        <p className="price">가격: {menu.menuPrice.toLocaleString()}원</p>
      </div>
    </div>
  );
}

export default App;
