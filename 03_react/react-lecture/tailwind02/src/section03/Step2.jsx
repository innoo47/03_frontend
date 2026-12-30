// 2-3 2단계: 1단계에서 복사한 클래스 문자열을 Badge 컴포넌트 하나로 묶고, 쓰는 쪽은 tone만 고른다.
import Badge from './Badge.jsx';

// 같은 모양의 클래스 묶음은 Badge 컴포넌트 하나에만 있다. 쓰는 쪽은 tone만 고른다.
function BadgeList() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">반복되는 클래스를 컴포넌트로 묶기</h1>
      <ul className="space-y-2">
        <li className="flex items-center gap-3">
          열무김치라떼 <Badge tone="success">주문 가능</Badge>
        </li>
        <li className="flex items-center gap-3">
          생갈치쉐이크 <Badge tone="warning">재료 부족</Badge>
        </li>
        <li className="flex items-center gap-3">
          앙버터김치찜 <Badge>주문 불가</Badge>
        </li>
      </ul>
    </div>
  );
}

export default BadgeList;
