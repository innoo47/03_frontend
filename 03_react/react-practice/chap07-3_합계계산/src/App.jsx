import { useState } from 'react';
import MenuRow from './MenuRow.jsx';
import './App.css';

const initialMenus = [
  { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500, orderableStatus: 'Y' },
  { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000, orderableStatus: 'Y' },
  { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000, orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', menuPrice: 13000, orderableStatus: 'N' },
  { menuCode: 6, menuName: '생마늘샐러드', menuPrice: 12000, orderableStatus: 'Y' },
  { menuCode: 9, menuName: '홍어마카롱', menuPrice: 9000, orderableStatus: 'Y' },
];

function App() {
  const [menus, setMenus] = useState(initialMenus);
  const [note, setNote] = useState('');

  // TODO: 주문 가능한 메뉴의 가격 합계와 평균을 계산한다.
  //       계산할 때마다 콘솔에 '합계를 계산했다'를 찍는다.

  function handleToggle(menuCode) {
    setMenus(
      menus.map((menu) =>
        menu.menuCode === menuCode
          ? { ...menu, orderableStatus: menu.orderableStatus === 'Y' ? 'N' : 'Y' }
          : menu,
      ),
    );
  }

  return (
    <div className="page">
      <h1>오늘의 메뉴 관리</h1>
      <label>
        메모 <input id="note" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <table>
        <tbody>
          {menus.map((menu) => (
            <MenuRow key={menu.menuCode} menu={menu} onToggle={handleToggle} />
          ))}
        </tbody>
      </table>
      <p className="total">주문 가능 합계: </p>
      <p className="average">주문 가능 평균: </p>
    </div>
  );
}

export default App;
