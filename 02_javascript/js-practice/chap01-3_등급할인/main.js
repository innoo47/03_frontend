// 회원 등급별 할인 가격
const price = 20000; // 한우딸기국밥
const grades = ['VIP', 'GOLD', 'SILVER', 'BASIC'];

for (const grade of grades) {
    let rate = 0;

    // TODO: 등급에 맞는 할인율을 rate에 넣는다.
    //       VIP 0.2, GOLD 0.1, SILVER 0.05, 그 밖의 등급은 0
    switch (grade) {
        case 'VIP':
            rate = 0.2;
            break;
        case 'GOLD':
            rate = 0.1;
            break;
        case 'SILVER':
            rate = 0.05;
            break;
        default:
            rate = 0;
    }


    // TODO: 할인된 가격을 구하고 기대 출력처럼 한 줄을 출력한다.
    //       할인율이 0이면 괄호 안에 「할인 없음」을 쓴다.
    if(rate * 100 != 0) {
        console.log(`${grade}: ${price - (price * rate)}원 (${rate * 100}% 할인)`);
    } else {
        console.log(`${grade}: ${price - (price * rate)}원 (할인 없음)`);
    }
}
