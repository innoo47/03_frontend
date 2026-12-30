import Card from './components/Card.jsx';
import './App.css';

// 이 파일은 고치지 않는다. Card 컴포넌트를 완성하면 화면이 바뀐다.
function App() {
  return (
    <main>
      <Card title="오늘의 메뉴">
        <p>열무김치라떼</p>
        <p>4,500원</p>
      </Card>
      <Card title="공지">
        <p>매주 월요일은 쉽니다.</p>
      </Card>
      <Card>
        <p>제목을 넘기지 않은 카드이다.</p>
      </Card>
    </main>
  );
}

export default App;
