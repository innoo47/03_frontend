// 계산된 프로퍼티 이름
// 키를 변수에 든 값으로 정하려면, 객체를 만든 뒤 대괄호 표기법으로 따로 넣어야 했다.
const key = 'menuPrice';
const menu = { menuName: '열무김치라떼' };
menu[key] = 4500;
console.log(menu);

// ES6부터 객체 리터럴 안에서 [식] 의 결과를 키로 바로 쓸 수 있다.
const menu2 = {
    menuName: '열무김치라떼',
    [key]: 4500
};
console.log(menu2);

// 대괄호 안에는 문자열을 만드는 식을 쓸 수 있다.
const prefix = 'menu';
const menu3 = {
    [prefix + 'Name']: '우럭스무디',
    [`${prefix}Price`]: 5000
};
console.log(menu3);
