// 1-1 1단계: 이전 방식 1. 인라인 style 객체로 꾸민 카드를 놓는다.
import InlineCard from './InlineCard.jsx';

function StyleCompare() {
  return (
    <div className="space-y-4">
      <h1 className="mt-4 text-2xl font-bold">스타일을 입히는 방법</h1>
      <InlineCard />
    </div>
  );
}

export default StyleCompare;
