// 반복문
// for, while, break, continue 는 Java와 쓰는 방법이 같다.
// 반복 변수는 int 대신 let 으로 선언한다.
for (let i = 1; i <= 3; i++) {
    console.log(`${i}번째 반복`);
}

let n = 3;
while (n > 0) {
    console.log(`남은 횟수: ${n}`);
    n--;
}

// for...of 는 Java의 향상된 for 문처럼 배열의 값을 하나씩 꺼낸다.
// 배열은 5장에서 자세히 다룬다.
const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크'];
for (const menu of menus) {
    if (menu === '우럭스무디') continue;
    console.log(menu);
}
