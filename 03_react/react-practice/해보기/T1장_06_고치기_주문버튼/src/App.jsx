function App() {
  return (
    <div className="space-x-2 p-6">
      <button
        type="button"
        className="order rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-300 text-gray-500 cursor-not-allowed"
      >
        주문하기
      </button>
      <button
        type="button"
        disabled
        className="sold-out rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-300 text-gray-500 cursor-not-allowed"
      >
        품절
      </button>
    </div>
  );
}

export default App;
