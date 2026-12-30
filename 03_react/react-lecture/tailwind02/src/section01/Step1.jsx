// 2-1 1단계: 이전 방식. CSS 파일의 미디어 쿼리로 화면 폭에 따라 열 수를 바꾼다.
import './Step1.css';

const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크', '갈릭미역파르페', '생마늘샐러드', '민트미역국'];

// 열 수를 바꾸는 규칙은 Step1.css의 기본 블록과 미디어 쿼리 블록에 나뉘어 있다.
function ResponsiveGrid() {
  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">반응형 접두사</h1>

      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu} className="rounded-lg border border-gray-300 p-4">
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResponsiveGrid;
