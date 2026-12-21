// 메뉴 모듈
// 모듈 안에서 만든 변수와 함수는 이 파일 안에서만 보인다. (모듈 스코프)
// 다른 파일에서 쓰게 하려면 export를 붙인다.
export const TAX_RATE = 0.1;

export function format(name, price) {
    return `${name} ${price.toLocaleString('ko-KR')}원`;
}
