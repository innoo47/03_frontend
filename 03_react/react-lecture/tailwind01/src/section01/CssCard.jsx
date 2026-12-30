// 2. CSS 파일: 클래스 이름은 페이지 전체에서 하나의 이름표이다.
import './CssCard.css';

function CssCard() {
  return (
    <div className="card">
      <h3 className="title">CSS 파일</h3>
      <p>제목을 파란색으로 지정했다.</p>
    </div>
  );
}

export default CssCard;
