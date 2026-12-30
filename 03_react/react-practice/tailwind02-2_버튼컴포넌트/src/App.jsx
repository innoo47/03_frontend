import Button from './components/Button.jsx';

function App() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">메뉴 관리</h1>
      <div className="mt-4 flex gap-3">
        <Button onClick={() => console.log('저장 버튼을 눌렀다')}>저장</Button>
        <Button variant="danger" onClick={() => console.log('삭제 버튼을 눌렀다')}>
          삭제
        </Button>
        <Button disabled>주문 마감</Button>
        <Button variant="danger" disabled>
          삭제 불가
        </Button>
      </div>
    </main>
  );
}

export default App;
