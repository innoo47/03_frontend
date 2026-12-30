// 1-5 1단계: hover: 접두사로 마우스를 올렸을 때만 바탕색을 바꾼다.
// 접두사 hover:·focus:·disabled:를 붙이면 그 상태일 때만 클래스가 적용된다.
function StateVariants() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">상태에 따라 바뀌는 스타일</h1>

      {/* 1. hover: 마우스를 올리면 바탕이 더 진해진다. */}
      <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        마우스를 올려 보세요
      </button>
    </div>
  );
}

export default StateVariants;
