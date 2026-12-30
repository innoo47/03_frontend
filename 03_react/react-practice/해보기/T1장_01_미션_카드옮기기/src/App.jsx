const cardStyle = {
  padding: '16px',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
};
const titleStyle = { fontSize: '20px', fontWeight: 'bold', color: '#193cb8' };

function App() {
  return (
    <div className="p-6">
      {/* 1. 바깥 div의 style을 지우고, 강의 예제 TailwindCard의 바깥 div와 같은 클래스를 붙인다. */}
      <div style={cardStyle}>
        {/* 2. h3의 style을 지우고, TailwindCard의 제목과 같은 클래스를 붙인다. */}
        <h3 style={titleStyle}>오늘의 메뉴</h3>
        <p>민트미역국 15,000원</p>
      </div>
      {/* 3. 쓰지 않게 된 cardStyle, titleStyle 상수를 파일 위쪽에서 지운다. */}
    </div>
  );
}

export default App;
