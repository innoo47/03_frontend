// 메뉴 조회와 오류 보여 주기
const API = "http://localhost:8080";
const form = document.querySelector("#search");
const codeInput = document.querySelector("#menu-code");
const button = form.querySelector("button");
const result = document.querySelector("#result");

// TODO: 폼을 제출하면 아래 순서로 처리한다.
//   1. 페이지가 다시 열리지 않게 기본 동작을 막는다.
//   2. #result에 "불러오는 중..."을 쓰고, 버튼을 누를 수 없게 한다.
//   3. GET /api/menus/{입력한 코드}로 메뉴를 받는다.
//   4. 성공하면 #result에 "생갈치쉐이크 · 6,000원"처럼 쓴다.
//   5. 서버가 오류로 응답하면 "오류 404: 메뉴 코드 99번 메뉴가 없습니다."처럼 상태 코드와 서버의 메시지를 쓴다.
//   6. 서버에 연결하지 못하면 "서버에 연결할 수 없습니다. 실습 API가 켜져 있는지 확인해 주세요."를 쓴다.
//   7. 오류일 때만 #result에 error 클래스를 붙인다.
//   8. 성공하든 실패하든 끝나면 버튼을 다시 누를 수 있게 한다.

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  result.textContent = "불러오는 중...";
  result.classList.remove("error");
  button.disabled = true;

  try {
    const respose = await fetch(`${API}/api/menus/${codeInput.value}`);
    const data = await respose.json();
    if (!respose.ok) throw new Error(`오류 ${respose.status}: ${data.message}`);
    result.textContent = `${data.menuName} · ${data.menuPrice.toLocaleString()}원`;
  } catch (error) {
    result.textContent =
      error instanceof TypeError
        ? "서버에 연결할 수 없습니다. 실습 API가 켜져 있는지 확인해 주세요"
        : error.message;
    result.classList.add("error");
  } finally {
    button.disabled = false;
  }
});
