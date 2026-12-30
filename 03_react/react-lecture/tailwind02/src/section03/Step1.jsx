// 2-3 1단계: 이전 방식. 배지마다 같은 클래스 문자열을 복사해 적는다.
function BadgeList() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">반복되는 클래스를 컴포넌트로 묶기</h1>
      <ul className="space-y-2">
        <li className="flex items-center gap-3">
          열무김치라떼{' '}
          <span className="rounded-full px-3 py-1 text-sm font-medium bg-green-100 text-green-800">주문 가능</span>
        </li>
        <li className="flex items-center gap-3">
          생갈치쉐이크{' '}
          <span className="rounded-full px-3 py-1 text-sm font-medium bg-yellow-100 text-yellow-800">재료 부족</span>
        </li>
        <li className="flex items-center gap-3">
          앙버터김치찜{' '}
          <span className="rounded-full px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700">주문 불가</span>
        </li>
      </ul>
    </div>
  );
}

export default BadgeList;
