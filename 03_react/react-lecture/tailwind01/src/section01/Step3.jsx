// 1-1 3단계: 2단계에 더해, 이전 방식 3. CSS Modules로 꾸민 카드를 놓는다.
import InlineCard from './InlineCard.jsx';
import CssCard from './CssCard.jsx';
import Notice from './Notice.jsx';
import ModuleCard from './ModuleCard.jsx';

// Notice.css가 CssCard.css보다 늦게 불러와지므로, CSS 파일 카드의 제목은 빨간색으로 덮어쓰인다.
function StyleCompare() {
  return (
    <div className="space-y-4">
      <h1 className="mt-4 text-2xl font-bold">스타일을 입히는 방법</h1>
      <InlineCard />
      <CssCard />
      <Notice />
      <ModuleCard />
    </div>
  );
}

export default StyleCompare;
