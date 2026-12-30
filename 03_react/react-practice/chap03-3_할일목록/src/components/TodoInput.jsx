// TODO: props로 입력 칸 글자와 두 함수를 받아 입력 칸과 버튼에 연결한다.
function TodoInput() {
  return (
    <div className="todo-input">
      <input type="text" placeholder="할 일을 입력하세요" />
      <button type="button">추가</button>
    </div>
  );
}

export default TodoInput;
