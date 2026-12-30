import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([{ id: 1, text: '장보기', done: false }]);
  // TODO: 입력 칸의 값을 담을 state를 만든다.

  // TODO: 할 일 추가, 완료 바꾸기, 삭제 함수를 만든다.

  return (
    <div className="todo">
      <h1>할 일 목록</h1>
      <form>
        <input id="todo-input" placeholder="할 일을 입력하세요" />
        <button>추가</button>
      </form>
      <ul>
        {/* TODO: todos 배열로 목록을 그린다. */}
      </ul>
      <p className="remain">남은 할 일 0개</p>
    </div>
  );
}

export default App;
