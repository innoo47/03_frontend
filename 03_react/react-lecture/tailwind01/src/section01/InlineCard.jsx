// 1. 인라인 style 객체: 스타일이 컴포넌트 안에 있지만 :hover나 미디어 쿼리를 쓸 수 없다.
const cardStyle = {
  padding: '16px',
  border: '1px solid #dee2e6',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
};
const titleStyle = { fontSize: '20px', fontWeight: 'bold', color: '#1864ab' };

function InlineCard() {
  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>인라인 style</h3>
      <p>스타일 객체를 style 속성에 넘긴다.</p>
    </div>
  );
}

export default InlineCard;
