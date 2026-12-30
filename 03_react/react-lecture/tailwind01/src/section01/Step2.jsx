// 1-1 2단계: 1단계에 더해, 이전 방식 2. CSS 파일로 꾸민 카드와, 같은 클래스 이름을 쓴 알림을 놓는다.
import InlineCard from './InlineCard.jsx';
import CssCard from './CssCard.jsx';
import Notice from './Notice.jsx';

// Notice.css가 CssCard.css보다 늦게 불러와지므로, CSS 파일 카드의 제목은 빨간색으로 덮어쓰인다.
function StyleCompare() {
  return (
    <div className="space-y-4">
      <h1 className="mt-4 text-2xl font-bold">스타일을 입히는 방법</h1>
      <InlineCard />
      <CssCard />
      <Notice />
    </div>
  );
}

export default StyleCompare;
