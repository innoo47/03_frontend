import { memo, useCallback, useState } from 'react';

const AddButton = memo(function AddButton({ onAdd }) {
  console.log('AddButton을 다시 그렸다');
  return (
    <button className="add" onClick={onAdd}>
      장바구니에 담기
    </button>
  );
});

function App() {
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState('');

  const handleAdd = useCallback(() => {
    setAmount(amount + 1);
  }, []);

  return (
    <div>
      <h1>흑마늘아메리카노</h1>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="요청 사항" />
      <p className="amount">담은 수량: {amount}개</p>
      <AddButton onAdd={handleAdd} />
    </div>
  );
}

export default App;
