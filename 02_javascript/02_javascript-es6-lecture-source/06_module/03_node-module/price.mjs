// Node.js에서 import와 export를 쓰려면 파일 확장자를 .mjs로 한다.
// (package.json에 "type": "module"을 적으면 .js 파일도 모듈이 된다.)
export const TAX_RATE = 0.1;

export function withTax(price) {
    return Math.round(price * (1 + TAX_RATE));
}

// 모듈 안에서만 쓰는 함수는 내보내지 않는다.
function addComma(number) {
    return number.toLocaleString('ko-KR');
}

export default function formatPrice(price) {
    return `${addComma(price)}원`;
}
