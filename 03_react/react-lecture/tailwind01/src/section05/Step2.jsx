// 1-5 2단계: 1단계에 더해, focus: 접두사로 입력 칸에 포커스가 있을 때 테두리와 고리를 바꾼다.
// 접두사 hover:·focus:·disabled:를 붙이면 그 상태일 때만 클래스가 적용된다.
function StateVariants() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">상태에 따라 바뀌는 스타일</h1>

      {/* 1. hover: 마우스를 올리면 바탕이 더 진해진다. */}
      <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        마우스를 올려 보세요
      </button>

      {/* 2. focus: 입력 칸을 누르면 테두리 색과 바깥 고리가 생긴다. */}
      <div>
        <input
          type="text"
          placeholder="눌러서 입력해 보세요"
          className="w-72 rounded-md border border-gray-300 px-3 py-2 outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>
    </div>
  );
}

export default StateVariants;
