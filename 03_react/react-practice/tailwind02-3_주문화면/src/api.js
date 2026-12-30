// 실습 API(menu-api) 주소. 실습 API를 켠 상태에서 화면을 연다.
const API_URL = 'http://localhost:8080';

// 실습 API에 요청을 보내고 응답 JSON을 돌려준다.
// options는 fetch의 두 번째 인수와 같다(method, headers, body).
// 응답 상태가 200번대가 아니면 서버가 보낸 message로 오류를 던진다.
export async function requestJson(path, options) {
  let response;
  try {
    response = await fetch(API_URL + path, options);
  } catch {
    throw new Error('서버에 연결할 수 없습니다. 실습 API가 켜져 있는지 확인해 주세요.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
