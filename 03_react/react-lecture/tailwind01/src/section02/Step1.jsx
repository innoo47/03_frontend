// 1-2 1단계: Tailwind 클래스를 붙인 제목으로 설치가 끝났는지 확인한다.
// 설치가 끝났는지 확인하는 컴포넌트. 글자가 크고 굵은 파란색에 밑줄로 보이면 Tailwind가 적용된 것이다.
function InstallCheck() {
  return <h1 className="mt-4 text-3xl font-bold text-blue-600 underline">Tailwind가 적용되었다</h1>;
}

export default InstallCheck;
