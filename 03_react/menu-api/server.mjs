// 메뉴 주문 실습 API. 패키지 설치 없이 `node server.mjs`로 켠다.
// 주소: http://localhost:8080 (다른 포트는 환경 변수 PORT)
// 데이터는 메모리에만 있으며, 서버를 다시 켜면 data.mjs의 처음 값으로 돌아간다.
import { createServer } from "node:http";
import { categories, menus as initialMenus } from "./data.mjs";

const PORT = Number(process.env.PORT ?? 8080);
const menus = initialMenus.map((menu) => ({ ...menu }));
const orders = [];
let nextMenuCode = Math.max(...menus.map((m) => m.menuCode)) + 1;
let nextOrderCode = 1;

// 요청 처리 중 오류를 알릴 때 던진다.
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(body === undefined ? undefined : JSON.stringify(body));
}

async function readJson(req) {
  let text = "";
  for await (const chunk of req) text += chunk;
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(400, "요청 본문이 올바른 JSON이 아닙니다.");
  }
}

function findMenu(menuCode) {
  const menu = menus.find((m) => m.menuCode === menuCode);
  if (!menu) throw new ApiError(404, `메뉴 코드 ${menuCode}번 메뉴가 없습니다.`);
  return menu;
}

// 등록·수정 요청 본문을 검사하고 메뉴 필드만 골라 돌려준다.
function toMenuFields(body) {
  const { menuName, menuPrice, categoryCode, orderableStatus } = body ?? {};
  if (typeof menuName !== "string" || menuName.trim() === "" || menuName.length > 30)
    throw new ApiError(400, "메뉴 이름은 1~30자의 문자열이어야 합니다.");
  if (!Number.isInteger(menuPrice) || menuPrice < 0)
    throw new ApiError(400, "메뉴 가격은 0 이상의 정수여야 합니다.");
  if (!categories.some((c) => c.categoryCode === categoryCode))
    throw new ApiError(400, "카테고리 코드가 올바르지 않습니다.");
  if (orderableStatus !== "Y" && orderableStatus !== "N")
    throw new ApiError(400, "주문 가능 상태는 Y 또는 N이어야 합니다.");
  return { menuName, menuPrice, categoryCode, orderableStatus };
}

function createOrder(body) {
  const items = body?.items;
  if (!Array.isArray(items) || items.length === 0) throw new ApiError(400, "주문할 메뉴가 없습니다.");
  const orderItems = items.map(({ menuCode, orderAmount }) => {
    const menu = menus.find((m) => m.menuCode === menuCode);
    if (!menu) throw new ApiError(400, `메뉴 코드 ${menuCode}번 메뉴가 없습니다.`);
    if (menu.orderableStatus !== "Y") throw new ApiError(400, `${menu.menuName}은(는) 지금 주문할 수 없습니다.`);
    if (!Number.isInteger(orderAmount) || orderAmount < 1) throw new ApiError(400, "주문 수량은 1 이상의 정수여야 합니다.");
    return { menuCode, menuName: menu.menuName, menuPrice: menu.menuPrice, orderAmount };
  });
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const order = {
    orderCode: nextOrderCode++,
    orderDate: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    orderTime: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`,
    totalOrderPrice: orderItems.reduce((sum, item) => sum + item.menuPrice * item.orderAmount, 0),
    items: orderItems,
  };
  orders.push(order);
  return order;
}

async function handle(req, res) {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const parts = url.pathname.split("/").filter(Boolean); // 예: ["api", "menus", "3"]
  const [api, resource, id] = parts;
  if (api !== "api" || parts.length > 3) throw new ApiError(404, "없는 경로입니다.");
  const code = id === undefined ? undefined : Number(id);
  if (id !== undefined && !Number.isInteger(code)) throw new ApiError(404, "없는 경로입니다.");
  const notAllowed = () => { throw new ApiError(405, `${req.method} 요청은 이 경로에서 쓸 수 없습니다.`); };

  if (resource === "categories" && code === undefined) {
    if (req.method !== "GET") notAllowed();
    return send(res, 200, categories);
  }
  if (resource === "menus" && code === undefined) {
    if (req.method === "GET") {
      const category = url.searchParams.get("categoryCode");
      const status = url.searchParams.get("orderableStatus");
      return send(res, 200, menus.filter((m) =>
        (category === null || m.categoryCode === Number(category)) && (status === null || m.orderableStatus === status)));
    }
    if (req.method === "POST") {
      const fields = toMenuFields(await readJson(req)); // 값이 틀리면 여기서 멈추므로 번호를 쓰지 않는다.
      const menu = { menuCode: nextMenuCode++, ...fields };
      menus.push(menu);
      return send(res, 201, menu, { Location: `/api/menus/${menu.menuCode}` });
    }
    notAllowed();
  }
  if (resource === "menus") {
    const menu = findMenu(code);
    if (req.method === "GET") return send(res, 200, menu);
    if (req.method === "PUT") {
      Object.assign(menu, toMenuFields(await readJson(req)));
      return send(res, 200, menu);
    }
    if (req.method === "DELETE") {
      menus.splice(menus.indexOf(menu), 1);
      return send(res, 204);
    }
    notAllowed();
  }
  if (resource === "orders" && code === undefined) {
    if (req.method !== "POST") notAllowed();
    return send(res, 201, createOrder(await readJson(req)));
  }
  if (resource === "orders") {
    if (req.method !== "GET") notAllowed();
    const order = orders.find((o) => o.orderCode === code);
    if (!order) throw new ApiError(404, `주문 코드 ${code}번 주문이 없습니다.`);
    return send(res, 200, order);
  }
  throw new ApiError(404, "없는 경로입니다.");
}

const server = createServer(async (req, res) => {
  // 브라우저가 다른 출처(예: Live Server의 5500번 포트)에서 보낸 요청을 허용한다.
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Expose-Headers", "Location"); // 등록 응답의 Location을 브라우저 코드에서 읽을 수 있게 한다.
  if (req.method === "OPTIONS") {
    // 브라우저가 PUT·DELETE나 JSON 본문 요청 전에 먼저 보내는 사전 요청(preflight)이다.
    res.writeHead(204);
    res.end();
  } else {
    try {
      await handle(req, res);
    } catch (error) {
      const status = error instanceof ApiError ? error.status : 500;
      if (status === 500) console.error(error);
      send(res, status, { status, message: status === 500 ? "서버 오류입니다." : error.message });
    }
  }
  console.log(`${req.method} ${req.url} → ${res.statusCode}`);
});

server.listen(PORT, () => {
  console.log(`메뉴 실습 API가 켜졌습니다: http://localhost:${PORT}`);
  console.log("끄려면 이 창에서 Ctrl+C를 누릅니다.");
});
