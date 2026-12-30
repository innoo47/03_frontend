// 1-4 1단계: Flexbox 클래스로 내비게이션 바의 양 끝에 제목과 링크를 놓는다.
// Flexbox와 Grid도 클래스로 적는다. 속성 이름과 값이 클래스 이름에 그대로 들어 있다.
function LayoutUtilities() {
  return (
    <div className="mt-4 space-y-6">
      <h1 className="text-2xl font-bold">Flexbox와 Grid</h1>

      {/* 1. Flexbox: display: flex; justify-content: space-between; align-items: center; */}
      <nav className="flex items-center justify-between bg-gray-800 px-6 py-3 text-white">
        <strong>메뉴판</strong>
        <div className="flex gap-4">
          <a href="#">메뉴</a>
          <a href="#">주문</a>
          <a href="#">문의</a>
        </div>
      </nav>
    </div>
  );
}

export default LayoutUtilities;
