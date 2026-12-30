function App() {
  return (
    <div>
      <header className="bg-gray-800 px-6 py-3 text-white">
        <strong className="flex items-center justify-between text-lg">메뉴판</strong>
        <nav className="gap-4">
          <a href="#">메뉴</a>
          <a href="#">주문</a>
          <a href="#">문의</a>
        </nav>
      </header>
      <p className="p-6">오늘의 메뉴를 확인하세요.</p>
    </div>
  );
}

export default App;
