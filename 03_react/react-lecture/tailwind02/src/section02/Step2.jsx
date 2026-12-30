// 2-2 2단계: 1단계에 더해, 배열과 join으로 주문 불가 메뉴의 클래스를 바꾼다.
import { useState } from 'react';

const categories = ['전체', '커피', '기타'];
const menus = [
  { menuCode: 1, menuName: '열무김치라떼', orderableStatus: 'Y' },
  { menuCode: 5, menuName: '앙버터김치찜', orderableStatus: 'N' },
  { menuCode: 16, menuName: '흑마늘아메리카노', orderableStatus: 'Y' },
];

function ConditionalClass() {
  const [selected, setSelected] = useState('전체');

  return (
    <div className="mt-4 space-y-4">
      <h1 className="text-2xl font-bold">조건에 따라 클래스 바꾸기</h1>

      {/* 1. 템플릿 리터럴: 공통 클래스 뒤에 조건에 따라 다른 클래스를 붙인다. */}
      <div className="flex gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            className={`rounded-full px-4 py-1 ${
              category === selected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 2. 배열 + join: 붙일 클래스를 배열에 모으고 빈칸으로 잇는다. */}
      <ul className="space-y-2">
        {menus.map((menu) => {
          const soldOut = menu.orderableStatus === 'N';
          const className = ['rounded-md border p-3', soldOut ? 'bg-gray-100 text-gray-400 line-through' : 'bg-white']
            .join(' ');
          return (
            <li key={menu.menuCode} className={className}>
              {menu.menuName}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ConditionalClass;
