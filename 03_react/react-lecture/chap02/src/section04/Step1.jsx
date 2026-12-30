// 2-4 1단계: 컴포넌트 없이 같은 카드 HTML을 두 번 복사해 적는다(이전 방식).
function ComponentIntro() {
  return (
    <div>
      <header>
        <h1>오늘의 메뉴</h1>
      </header>
      {/* 같은 카드를 복사했으므로, 카드 모양을 바꾸려면 두 곳을 모두 고쳐야 한다. */}
      <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
        <h3>열무김치라떼</h3>
        <p>4,500원</p>
      </div>
      <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
        <h3>열무김치라떼</h3>
        <p>4,500원</p>
      </div>
      <footer>메뉴는 매일 바뀝니다.</footer>
    </div>
  );
}

export default ComponentIntro;
