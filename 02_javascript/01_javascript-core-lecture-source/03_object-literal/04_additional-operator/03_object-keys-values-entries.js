// Object.keys, Object.values, Object.entries
const menu = {
    menuName : '열무김치라떼',
    menuPrice : 4500,
    orderableStatus : 'Y'
};

// for...in 은 키만 꺼내므로 값은 대괄호 표기법으로 다시 읽어야 한다.
for (const key in menu) {
    console.log(`${key} = ${menu[key]}`);
}

// 키, 값, [키, 값] 쌍을 배열로 돌려준다.
console.log(Object.keys(menu));
console.log(Object.values(menu));
console.log(Object.entries(menu));

// 결과가 배열이므로 length 로 개수를 세고 for...of 로 반복할 수 있다.
console.log(Object.keys(menu).length);
for (const entry of Object.entries(menu)) {
    console.log(`${entry[0]} = ${entry[1]}`);
}
