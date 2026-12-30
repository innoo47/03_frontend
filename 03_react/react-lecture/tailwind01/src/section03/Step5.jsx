// 1-3 5단계: 4단계에 더해, 앞의 유틸리티를 조합한 메뉴 카드를 만든다.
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

      {/* 3. 색: text-색-진하기, bg-색-진하기. 진하기는 50, 100~900, 950이다. */}
      <section>
        <h2 className="text-lg font-bold">3. 색</h2>
        <div className="flex gap-2">
          <span className="bg-orange-100 px-3 py-1 text-orange-700">orange-100 / orange-700</span>
          <span className="bg-green-100 px-3 py-1 text-green-700">green-100 / green-700</span>
          <span className="bg-gray-800 px-3 py-1 text-white">gray-800 / white</span>
        </div>
      </section>

      {/* 4. 테두리·둥글기·그림자 */}
      <section>
        <h2 className="text-lg font-bold">4. 테두리·둥글기·그림자</h2>
        <div className="flex gap-4">
          <div className="border p-4">border</div>
          <div className="border-2 border-blue-500 p-4">border-2 border-blue-500</div>
          <div className="rounded-lg border p-4">rounded-lg</div>
          <div className="rounded-full border px-6 py-4">rounded-full</div>
          <div className="rounded-lg p-4 shadow-md">shadow-md</div>
        </div>
      </section>

      {/* 5. 조합: 메뉴 카드 */}
      <section>
        <h2 className="text-lg font-bold">5. 조합한 메뉴 카드</h2>
        <article className="w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">커피</p>
          <h3 className="mt-1 text-lg font-bold">흑마늘아메리카노</h3>
          <p className="mt-2 text-xl font-bold text-orange-600">9,000원</p>
        </article>
      </section>
    </div>
  );
}

export default UtilityBasics;
