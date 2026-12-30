// 9-6 3단계: 2단계에 더해, path="*"로 어느 Route와도 맞지 않는 주소에 NotFound 화면을 보인다.
import { useState } from 'react';
import { Link, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router';

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">홈</Link> | <Link to="/mypage">마이페이지</Link> | <Link to="/login">로그인</Link> |{' '}
        <Link to="/events">이벤트</Link>
      </nav>
      <Outlet />
    </div>
  );
}

function MyPage({ isLogin }) {
  // 1. 그리는 도중 다른 주소로 보낼 때는 Navigate 컴포넌트를 돌려준다.
  if (!isLogin) {
    return <Navigate to="/login" replace />;
  }
  return <h2>마이페이지</h2>;
}

function Login({ onLogin }) {
  // 2. 이벤트 핸들러 안에서 주소를 바꿀 때는 useNavigate가 돌려준 함수를 부른다.
  const navigate = useNavigate();

  function handleLogin() {
    onLogin();
    navigate('/mypage');
  }

  return (
    <div>
      <h2>로그인</h2>
      <p>마이페이지는 로그인한 사람만 볼 수 있습니다.</p>
      <button onClick={handleLogin}>로그인</button>
    </div>
  );
}

// 전역 객체 Error와 이름이 겹치지 않게 NotFound로 짓는다.
function NotFound() {
  return (
    <div>
      <h2>페이지를 찾을 수 없습니다</h2>
      <Link to="/">홈으로</Link>
    </div>
  );
}

function LoginRedirect() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h2>홈</h2>} />
        <Route path="mypage" element={<MyPage isLogin={isLogin} />} />
        <Route path="login" element={<Login onLogin={() => setIsLogin(true)} />} />
      </Route>
      {/* 3. path="*"는 위의 어떤 Route와도 맞지 않는 주소를 받는다. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default LoginRedirect;
