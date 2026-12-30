// 메뉴 하나를 요청한다. 돌려주는 값은 fetch와 같은 응답 객체이다.
// 느린 네트워크를 흉내 내려고 1번 메뉴만 응답을 1초 늦게 돌려준다. 이 파일은 고치지 않는다.
export async function fetchMenu(menuCode) {
  if (menuCode === '1') {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  return fetch(`http://localhost:8080/api/menus/${menuCode}`);
}
