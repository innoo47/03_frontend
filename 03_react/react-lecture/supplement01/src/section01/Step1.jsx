// 1-1 1단계: 이전 방식. 두 컴포넌트가 useFetch로 같은 메뉴 목록을 따로 불러온다.
import { useState } from 'react';
import useFetch from './useFetch.js';

const API_URL = 'http://localhost:8080/api';

function MenuCount() {
  const { data: menus } = useFetch(`${API_URL}/menus`);
  return <p>메뉴 {menus ? menus.length : '-'}개</p>;
}

function MenuList() {
  // MenuCount와 주소가 같아도 이 컴포넌트의 요청을 새로 보낸다.
  const { data: menus, loading, error } = useFetch(`${API_URL}/menus`);

  if (loading) return <p>메뉴를 불러오는 중...</p>;
  if (error) return <p style={{ color: 'crimson' }}>메뉴를 불러오지 못했습니다.</p>;

  return (
    <ul>
      {menus.slice(0, 5).map((menu) => (
        <li key={menu.menuCode}>
          {menu.menuName} {menu.menuPrice.toLocaleString()}원
        </li>
      ))}
    </ul>
  );
}

function MenuPage() {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <h1>useFetch로 메뉴 불러오기</h1>
      <MenuCount />
      <button onClick={() => setOpen(!open)}>{open ? '목록 닫기' : '목록 열기'}</button>
      {/* 닫으면 MenuList가 사라지면서 불러온 데이터도 함께 사라진다. */}
      {open && <MenuList />}
    </div>
  );
}

export default MenuPage;
