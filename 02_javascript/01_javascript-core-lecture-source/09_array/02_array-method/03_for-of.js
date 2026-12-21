// 배열 순회 : for, for...of, forEach
const menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크'];

// 1. 인덱스를 쓰는 for 문 : 인덱스 변수와 길이 비교를 직접 관리한다.
for (let i = 0; i < menus.length; i++) {
    console.log(`${i} : ${menus[i]}`);
}

// 2. for...of : 값을 하나씩 꺼낸다. break, continue 를 쓸 수 있다.
for (const menu of menus) {
    if (menu === '우럭스무디') break;
    console.log(menu);
}

// 3. forEach : 요소마다 콜백 함수를 호출하며 값과 인덱스를 함께 넘긴다. break 는 쓸 수 없다.
menus.forEach((menu, index) => console.log(`${index + 1}번 ${menu}`));
