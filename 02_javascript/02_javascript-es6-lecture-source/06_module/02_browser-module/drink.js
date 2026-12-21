// 음료 모듈
// menu.js와 같은 이름의 함수가 있어도 파일마다 스코프가 달라 충돌하지 않는다.
// 파일에서 대표로 내보낼 값 하나는 export default로 내보낸다.
export default function format(name, size) {
    return `${name} (${size})`;
}
