// 2-4 2단계: 1단계의 대괄호 색을 index.css의 @theme에 더한 brand 색 클래스로 바꾼다.
// index.css의 @theme에 더한 brand 색을 기본 색처럼 쓴다.
function ThemeColor() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">테마에 색 더하기</h1>
      <div className="w-72 rounded-lg bg-brand-50 p-4">
        <h2 className="text-lg font-bold text-brand-700">오늘의 추천</h2>
        <p className="mt-1">까나리코코넛쥬스</p>
        <button type="button" className="mt-3 rounded-md bg-brand-500 px-4 py-2 text-white hover:bg-brand-700">
          담기
        </button>
      </div>
    </div>
  );
}

export default ThemeColor;
