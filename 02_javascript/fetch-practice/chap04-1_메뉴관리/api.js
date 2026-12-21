// 실습 API에 요청을 보내는 함수를 모은 모듈
const API = 'http://localhost:8080';

// TODO 1: request(method, path, body) 함수를 작성한다. (내보내지 않는다)
//   - body가 있으면 JSON 본문과 Content-Type 헤더를 붙인다.
//   - 204 응답은 본문이 없으므로 null을 돌려준다.
//   - 응답이 성공이 아니면 서버의 message로 오류를 던진다.
//   - 성공하면 본문을 JSON으로 읽어 돌려준다.

// TODO 2: 아래 함수를 작성하고 내보낸다. 모두 request를 쓴다.
//   - getCategories()             GET    /api/categories
//   - getMenus(categoryCode)      GET    /api/menus (categoryCode가 있으면 ?categoryCode=…)
//   - createMenu(menu)            POST   /api/menus
//   - updateMenu(menuCode, menu)  PUT    /api/menus/{menuCode}
//   - deleteMenu(menuCode)        DELETE /api/menus/{menuCode}
