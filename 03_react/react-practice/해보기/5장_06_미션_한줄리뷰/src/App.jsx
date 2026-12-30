import { useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [score, setScore] = useState('5');
  const [reviews, setReviews] = useState([]);

  // 1. 제출 처리 함수를 만들고, 첫 줄에서 페이지가 새로 고쳐지는 것을 막는다.
  // 2. 앞뒤 공백을 지운 글자가 비었으면 추가하지 않는다.
  // 3. { id, text, score } 객체를 reviews 끝에 더한 새 배열을 넣는다(score는 숫자로 바꾼다).
  // 4. 추가한 뒤 리뷰 칸을 비운다(점수는 그대로 둔다).

  return (
    <div>
      <h1>한 줄 리뷰</h1>
      {/* 5. form에 제출 처리 함수를 연결한다. */}
      <form>
        <select id="score" value={score} onChange={(e) => setScore(e.target.value)}>
          <option value="5">5점</option>
          <option value="4">4점</option>
          <option value="3">3점</option>
          <option value="2">2점</option>
          <option value="1">1점</option>
        </select>{' '}
        <input id="review" value={text} onChange={(e) => setText(e.target.value)} placeholder="한 줄 리뷰" />{' '}
        <button className="submit">등록</button>
      </form>
      <ul className="reviews">
        {reviews.map((review) => (
          <li key={review.id}>
            {review.score}점 · {review.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
