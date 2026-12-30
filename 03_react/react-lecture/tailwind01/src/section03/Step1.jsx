// 1-3 1단계: 간격 유틸리티(p·px·py)로 안쪽 여백을 바꿔 본다.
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
    </div>
  );
}

export default UtilityBasics;
