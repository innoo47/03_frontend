// 주사위 이벤트
// 주사위를 굴려 6이 나오면 음료를 한 잔 더 준다.

// TODO 1: rollDice()는 1~6 사이의 정수 하나를 무작위로 돌려준다.
function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

// TODO 2: results는 rollDice를 1000번 호출한 결과를 담은 배열이다.
const results = [];
for (let i = 0; i < 1000; i++) {
    results.push(rollDice());
}

// 아래 코드는 고치지 않는다. 몇 번을 실행해도 같은 결과가 나와야 한다.
console.log(`굴린 횟수: ${results.length}`);
console.log(`모두 1~6 정수: ${results.every(n => Number.isInteger(n) && n >= 1 && n <= 6)}`);
const kinds = [1, 2, 3, 4, 5, 6].filter(n => results.includes(n));
console.log(`나온 숫자: ${kinds.join(', ')}`);
const winRate = results.filter(n => n === 6).length / results.length;
console.log(`당첨 비율이 0.1~0.25 사이: ${winRate >= 0.1 && winRate <= 0.25}`);
