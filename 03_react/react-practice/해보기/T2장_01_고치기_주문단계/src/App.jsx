function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">주문 진행</h1>
      <ol className="steps mt-4 flex gap-2 md:flex-col">
        <li className="rounded-md bg-blue-600 px-4 py-2 text-white">1. 장바구니</li>
        <li className="rounded-md bg-gray-100 px-4 py-2">2. 결제</li>
        <li className="rounded-md bg-gray-100 px-4 py-2">3. 완료</li>
      </ol>
      <button type="button" className="call mt-4 hidden rounded-md border px-4 py-2 md:block">
        전화로 주문하기
      </button>
    </div>
  );
}

export default App;
