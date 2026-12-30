// 1-1 4단계: 3단계에 더해, Tailwind 클래스만으로 꾸민 TailwindCard를 넣는다.
import InlineCard from './InlineCard.jsx';
import CssCard from './CssCard.jsx';
import Notice from './Notice.jsx';
import ModuleCard from './ModuleCard.jsx';
import TailwindCard from './TailwindCard.jsx';

// 같은 카드를 네 가지 방법으로 꾸몄다.
// Notice.css가 CssCard.css보다 늦게 불러와지므로, CSS 파일 카드의 제목은 빨간색으로 덮어쓰인다.
function StyleCompare() {
  return (
    <div className="space-y-4">
      <h1 className="mt-4 text-2xl font-bold">스타일을 입히는 방법</h1>
      <InlineCard />
      <CssCard />
      <Notice />
      <ModuleCard />
      <TailwindCard />
    </div>
  );
}

export default StyleCompare;
