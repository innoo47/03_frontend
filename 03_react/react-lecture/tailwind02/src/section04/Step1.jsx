// 2-4 1단계: 이전 방식. 기본 색에 없는 가게 대표 색을 대괄호로 쓰는 곳마다 적는다.
function ThemeColor() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">테마에 색 더하기</h1>
      <div className="w-72 rounded-lg bg-[#fff7ed] p-4">
        <h2 className="text-lg font-bold text-[#a63d06]">오늘의 추천</h2>
        <p className="mt-1">까나리코코넛쥬스</p>
        <button type="button" className="mt-3 rounded-md bg-[#e8590c] px-4 py-2 text-white hover:bg-[#a63d06]">
          담기
        </button>
      </div>
    </div>
  );
}

export default ThemeColor;
