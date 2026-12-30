// 9-6 1단계: 로그인 버튼을 누른 뒤 useNavigate가 돌려준 함수로 마이페이지로 옮긴다.
import { Link, Outlet, Route, Routes, useNavigate } from 'react-router';

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">홈</Link> | <Link to="/mypage">마이페이지</Link> | <Link to="/login">로그인</Link>
      </nav>
      <Outlet />
    </div>
  );
}

function MyPage() {
  return <h2>마이페이지</h2>;
}

function Login() {
  // 이벤트 핸들러 안에서 주소를 바꿀 때는 useNavigate가 돌려준 함수를 부른다.
  const navigate = useNavigate();

  function handleLogin() {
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

function LoginRedirect() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h2>홈</h2>} />
        <Route path="mypage" element={<MyPage />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
}

export default LoginRedirect;
