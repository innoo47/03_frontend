function App() {
  return (
    <div className="p-6">
      <div className="w-72 rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-bold text-brand-700">오늘의 추천</h2>
        <p className="mt-1">돌미나리백설기</p>
        <button type="button" className="add mt-3 rounded-md bg-brand-500 px-4 py-2 text-white hover:bg-brand-700">
          담기
        </button>
      </div>
    </div>
  );
}

export default App;
