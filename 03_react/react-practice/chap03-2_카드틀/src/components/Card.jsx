// TODO: title과 children을 props로 받는다. title을 넘기지 않으면 '이름 없음'을 보인다.
function Card() {
  return (
    <div className="card">
      <h2 className="card-title">제목</h2>
      <div className="card-body">내용</div>
    </div>
  );
}

export default Card;
