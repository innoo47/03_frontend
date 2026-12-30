// 2-2 1단계: 템플릿 리터럴로 고른 탭에만 파란 바탕 클래스를 붙인다.
import { useState } from 'react';

const categories = ['전체', '커피', '기타'];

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
    </div>
  );
}

export default ConditionalClass;
