// 3-5 1단계: 이전 방식. 버튼을 누르면 자식이 혼자 처리하고, 부모는 무엇을 골랐는지 모른다.

// 자식 컴포넌트: 할 일이 자식 안에 고정되어 있다.
function MenuButton({ name }) {
  function handleClick() {
    console.log(`고른 메뉴: ${name}`);
  }

  return <button onClick={handleClick}>{name}</button>;
}

// 부모 컴포넌트: 버튼만 그리고, 어떤 메뉴를 골랐는지 알 방법이 없다.
function FunctionProps() {
  return (
    <div>
      <h1>함수 props</h1>
      <p>버튼을 누르고 브라우저 콘솔을 본다.</p>
      <MenuButton name="열무김치라떼" />
      <MenuButton name="우럭스무디" />
    </div>
  );
}

export default FunctionProps;
