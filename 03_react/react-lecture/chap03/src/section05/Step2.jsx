// 3-5 2단계: 할 일을 부모가 함수로 만들어 props로 넘기고, 자식은 그 함수를 부른다.
/*
props로는 함수도 넘길 수 있다.
자식은 부모의 값을 직접 바꿀 수 없으므로, 부모가 넘겨준 함수를 불러서 부모에게 알린다.
값은 부모 → 자식으로만 흐르고, 자식은 받은 함수를 부를 뿐이다.
*/

// 자식 컴포넌트: 버튼을 누르면 부모가 넘겨준 onSelect를 메뉴 이름과 함께 부른다.
function MenuButton({ name, onSelect }) {
  return <button onClick={() => onSelect(name)}>{name}</button>;
}

// 부모 컴포넌트: 고른 메뉴를 처리하는 함수를 만들어 자식에게 넘긴다.
function FunctionProps() {
  function handleSelect(name) {
    console.log(`고른 메뉴: ${name}`);
  }

  return (
    <div>
      <h1>함수 props</h1>
      <p>버튼을 누르고 브라우저 콘솔을 본다.</p>
      <MenuButton name="열무김치라떼" onSelect={handleSelect} />
      <MenuButton name="우럭스무디" onSelect={handleSelect} />
    </div>
  );
}

export default FunctionProps;
