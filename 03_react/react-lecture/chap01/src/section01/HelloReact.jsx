// 컴포넌트는 화면 조각(JSX)을 돌려주는 함수다.
// 이 파일을 고치고 저장하면 개발 서버가 바뀐 부분만 브라우저에 다시 보낸다.
function HelloReact() {
  const course = "오늘의 메뉴";

  return (
    <div>
      <h1>안녕하세요, {course}!</h1>
      <p>이 화면은 HelloReact 컴포넌트가 그렸다.</p>
      <p>src/section01/HelloReact.jsx를 고치고 저장해 보자.</p>
    </div>
  );
}

export default HelloReact;
