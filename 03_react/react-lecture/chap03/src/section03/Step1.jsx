// 3-3 1단계: 이전 방식. 카드 안에 넣을 내용을 문자열 props로 넘긴다.

function Card({ title, text }) {
  const box = {
    border: '1px solid #ccc',
    borderRadius: '5px',
    padding: '10px',
    margin: '10px 0',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={box}>
      <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '5px' }}>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function ChildrenProps() {
  return (
    <div>
      <h1>children</h1>

      {/* 문장 하나는 넘길 수 있지만, 버튼이나 목록 같은 태그는 문자열로 넘기기 어렵다. */}
      <Card title="알림" text="이 내용은 text props로 넘어간다." />
      <Card title="오늘의 메뉴" text="열무김치라떼, 우럭스무디" />
    </div>
  );
}

export default ChildrenProps;
