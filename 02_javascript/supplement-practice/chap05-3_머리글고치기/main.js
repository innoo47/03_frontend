// 0이 찍히는 머리글 고치기
// TODO: 실행하면 머리글 끝에 0이 찍힌다. parts 배열 안의 조건만 고친다.
function makeHeader({ userName, cartCount, couponCount, isVip }) {
    const parts = [
        `${userName}님`,
        isVip && 'VIP',
        cartCount && `장바구니 ${cartCount}개`,
        couponCount && `쿠폰 ${couponCount}장`
    ];
    // 아래 줄은 고치지 않는다. false 인 조각만 빼고 이어 붙인다.
    return parts.filter((part) => part !== false).join(' | ');
}

// 아래 코드는 고치지 않는다.
console.log(makeHeader({ userName: '홍길동', cartCount: 2, couponCount: 0, isVip: true }));
console.log(makeHeader({ userName: '신사임당', cartCount: 0, couponCount: 3, isVip: false }));
console.log(makeHeader({ userName: '강감찬', cartCount: 0, couponCount: 0, isVip: false }));
