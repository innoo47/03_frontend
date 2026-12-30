// 1. 공통 클래스를 한 번만 적은 Tag 컴포넌트를 만든다. 태그 글자는 children으로 받는다.
// 2. color 값(orange, green, gray)마다 붙일 색 클래스를 객체에 모으고, color의 기본값은 gray로 한다.

function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">메뉴 태그</h1>
      <p className="mt-4 flex gap-2">
        {/* 3. 아래 세 span을 Tag로 바꾼다. */}
        <span className="tag rounded-md bg-orange-100 px-2 py-1 text-xs font-bold text-orange-700">매운맛</span>
        <span className="tag rounded-md bg-green-100 px-2 py-1 text-xs font-bold text-green-700">채식</span>
        <span className="tag rounded-md bg-gray-100 px-2 py-1 text-xs font-bold text-gray-700">포장 가능</span>
        {/* 4. color 없이 「신메뉴」 Tag를 하나 더 붙인다. */}
      </p>
    </div>
  );
}

export default App;
