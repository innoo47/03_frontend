// 1-3 2단계: 1단계에 더해, 글자 크기와 굵기 유틸리티를 붙인다.
// 간격·글자·색·테두리·둥글기·그림자 유틸리티를 하나씩 붙여 본다.
function UtilityBasics() {
  return (
    <div className="mt-4 space-y-6">
      <h1 className="text-2xl font-bold">간격·글자·색·테두리</h1>

      {/* 1. 간격: p는 안쪽 여백, m은 바깥 여백이다. 숫자 1은 0.25rem(4px)이다. */}
      <section>
        <h2 className="text-lg font-bold">1. 간격</h2>
        <div className="flex items-start gap-4">
          <div className="bg-sky-100 p-2">p-2</div>
          <div className="bg-sky-100 p-4">p-4</div>
          <div className="bg-sky-100 p-8">p-8</div>
          <div className="bg-sky-100 px-8 py-2">px-8 py-2</div>
        </div>
      </section>

      {/* 2. 글자: text-크기, font-굵기 */}
      <section>
        <h2 className="text-lg font-bold">2. 글자</h2>
        <p className="text-sm">text-sm 14px</p>
        <p className="text-base">text-base 16px</p>
        <p className="text-xl font-semibold">text-xl font-semibold 20px</p>
        <p className="text-3xl font-bold">text-3xl font-bold 30px</p>
      </section>
    </div>
  );
}

export default UtilityBasics;
