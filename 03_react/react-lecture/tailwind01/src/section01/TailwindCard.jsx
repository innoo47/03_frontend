// 4. Tailwind: 미리 만들어진 작은 클래스를 조합한다. CSS 파일을 따로 만들지 않는다.
function TailwindCard() {
  return (
    <div className="rounded-lg border border-gray-300 bg-white p-4">
      <h3 className="text-xl font-bold text-blue-800">Tailwind</h3>
      <p>클래스 이름만 보고 모양을 알 수 있다.</p>
    </div>
  );
}

export default TailwindCard;
