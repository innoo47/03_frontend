import { useState } from 'react';
import TodoInput from './components/TodoInput.jsx';
import './App.css';

function App() {
  // 아래 state와 함수 세 개는 고치지 않는다. state는 4장에서 배운다.
  // todos는 할 일 배열, text는 입력 칸의 글자이다. set으로 시작하는 함수로 값을 바꾸면 화면이 다시 그려진다.
  const [todos, setTodos] = useState([
    { id: 1, text: '우유 사기' },
    { id: 2, text: 'React 3장 복습하기' },
  ]);
  const [text, setText] = useState('');

  // 입력 칸의 글자가 바뀔 때 부른다.
  function handleTextChange(e) {
    setText(e.target.value);
  }

  // 입력한 글자로 할 일을 하나 더한다. 빈 글자는 더하지 않는다.
  function addTodo() {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim() }]);
    setText('');
  }

  // id가 같은 할 일을 지운다.
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="todo-app">
      <h1>할 일 목록</h1>

      {/* TODO: TodoInput에 입력 칸 글자와 두 함수를 props로 넘긴다. */}
      <TodoInput />

      {/* TODO: 아래 ul을 TodoList 컴포넌트로, li를 TodoItem 컴포넌트로 옮긴다. */}
      {/* map과 key는 5장에서 배운다. 지금은 배열의 항목마다 li를 하나씩 그린다는 것만 알면 된다. */}
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <button type="button" onClick={() => deleteTodo(todo.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
