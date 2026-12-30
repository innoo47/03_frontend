// TODO: SiteHeader.css의 규칙을 같은 모양의 Tailwind 클래스로 옮기고, CSS 파일과 import 줄을 지운다.
import './SiteHeader.css';

function SiteHeader() {
  return (
    <header className="site-header">
      <h1>메뉴판</h1>
      <nav>
        <a href="#menu">메뉴</a>
        <a href="#order">주문</a>
        <a href="#contact">문의</a>
      </nav>
    </header>
  );
}

export default SiteHeader;
