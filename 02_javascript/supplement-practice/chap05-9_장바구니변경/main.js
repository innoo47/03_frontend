// 장바구니 추가·삭제·수량 변경
// TODO: 아래 세 함수는 받은 cart 를 직접 바꾼다.
//       그래서 매번 같은 배열이 돌아와, 모든 줄이 마지막 장바구니 모양으로 찍힌다.
//       원본을 바꾸지 않고 새 배열을 돌려주게 고친다.

// 이미 담긴 메뉴면 수량을 1 늘리고, 없으면 수량 1로 뒤에 붙인다.
function addItem(cart, menu) {
    const found = cart.find((item) => item.menuCode === menu.menuCode);
    if (found) {
        found.quantity++;
    } else {
        cart.push({ menuCode: menu.menuCode, menuName: menu.menuName, quantity: 1 });
    }
    return cart;
}

// 메뉴 번호가 같은 항목을 뺀다.
function removeItem(cart, menuCode) {
    const index = cart.findIndex((item) => item.menuCode === menuCode);
    cart.splice(index, 1);
    return cart;
}

// 수량을 바꾼다. 0 이하로 바꾸면 그 항목을 뺀다.
function changeQuantity(cart, menuCode, quantity) {
    if (quantity <= 0) {
        return removeItem(cart, menuCode);
    }
    const found = cart.find((item) => item.menuCode === menuCode);
    found.quantity = quantity;
    return cart;
}

// 아래 코드는 고치지 않는다.
const show = (cart) => cart.map((item) => `${item.menuName} ${item.quantity}개`).join(', ') || '(비어 있음)';
const cart0 = [{ menuCode: 1, menuName: '열무김치라떼', quantity: 1 }];
const cart1 = addItem(cart0, { menuCode: 7, menuName: '민트미역국' });
const cart2 = addItem(cart1, { menuCode: 1, menuName: '열무김치라떼' });
const cart3 = changeQuantity(cart2, 7, 3);
const cart4 = changeQuantity(cart3, 1, 0);
const cart5 = removeItem(cart4, 7);
console.log(`1. ${show(cart1)}`);
console.log(`2. ${show(cart2)}`);
console.log(`3. ${show(cart3)}`);
console.log(`4. ${show(cart4)}`);
console.log(`5. ${show(cart5)}`);
console.log(`원본: ${show(cart0)}`);
console.log(`매번 새 배열인가: ${cart1 !== cart0}, ${cart2 !== cart1}, ${cart3 !== cart2}, ${cart4 !== cart3}`);
console.log(`바꾸지 않은 항목은 그대로인가: ${cart3[0] === cart2[0]}`);
