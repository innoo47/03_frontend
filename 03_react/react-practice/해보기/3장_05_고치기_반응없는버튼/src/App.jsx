function MenuButton({ name, onSelect }) {
  return <button onClick={onSelect}>{name}</button>;
}

function App() {
  function handleSelect(name) {
    console.log(`고른 메뉴: ${name}`);
  }

  return (
    <div>
      <h1>메뉴 고르기</h1>
      <p>버튼을 누르고 브라우저 콘솔을 본다.</p>
      <MenuButton name="열무김치라떼" onClick={handleSelect} />
      <MenuButton name="우럭스무디" onClick={handleSelect} />
    </div>
  );
}

export default App;
