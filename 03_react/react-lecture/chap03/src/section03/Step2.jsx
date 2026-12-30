// 3-3 2단계: 1단계의 text props 대신 태그 사이에 적은 내용을 children으로 받는다.
/*
children이란?
컴포넌트의 여는 태그와 닫는 태그 사이에 적은 내용이다.
React가 그 내용을 children이라는 이름의 props로 넘긴다.
틀(테두리, 제목)은 그대로 두고 안의 내용만 바꿔 쓰는 컴포넌트를 만들 때 쓴다.
*/

function Card({ title, children }) {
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
      <div>{children}</div>
    </div>
  );
}

function ChildrenProps() {
  return (
    <div>
      <h1>children</h1>

      {/* 태그 사이의 p와 button이 Card의 children이 된다. */}
      <Card title="알림">
        <p>이 내용은 Card 컴포넌트의 children으로 넘어간다.</p>
        <button>확인</button>
      </Card>

      {/* 같은 Card에 다른 내용을 넣는다. */}
      <Card title="오늘의 메뉴">
        <ul>
          <li>열무김치라떼</li>
          <li>우럭스무디</li>
        </ul>
      </Card>
    </div>
  );
}

export default ChildrenProps;
