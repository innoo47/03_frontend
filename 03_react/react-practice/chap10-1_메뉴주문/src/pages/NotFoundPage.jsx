import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section>
      <h2>없는 페이지입니다</h2>
      <p>
        <Link to="/">메뉴로 돌아가기</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;
