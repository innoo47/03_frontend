// 메뉴 모듈
// TODO: menus와 formatPrice는 이름을 붙여 내보내고, getTotal은 기본으로 내보낸다.

export const menus = [
    { menuCode: 1, menuName: '열무김치라떼', menuPrice: 4500 },
    { menuCode: 2, menuName: '우럭스무디', menuPrice: 5000 },
    { menuCode: 3, menuName: '생갈치쉐이크', menuPrice: 6000 },
];

export function formatPrice(price) {
    return `${price.toLocaleString('ko-KR')}원`;
}

export default function getTotal(list) {
    return list.reduce((sum, menu) => sum + menu.menuPrice, 0);
}
