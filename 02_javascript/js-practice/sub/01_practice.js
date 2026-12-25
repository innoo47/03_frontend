// 수량 입력 검사
// 키오스크에 입력한 수량은 문자열로 들어온다.
// 1~20 사이의 정수만 주문 수량으로 받는다.
// Number, isInteger 

// TODO: parseQuantity(input)를 만든다.
//       - 올바른 수량이면 숫자를, 아니면 null을 돌려준다.
//       - 앞뒤 공백은 허용한다.
//       - '2개'처럼 숫자 뒤에 글자가 붙은 값은 받지 않는다.
function parseQuantity(input) {
    const number = Number(input);
    if(!Number.isInteger(number)) return null;
    return number >= 1 && number <= 20? number : null;
}



// 아래 코드는 고치지 않는다.
const inputs = ['3', ' 12 ', '2개', 'abc', '', '0', '1.5', '25'];
for (const input of inputs) {
    const quantity = parseQuantity(input);
    console.log(`'${input}' → ${quantity === null ? '다시 입력' : quantity + '개'}`);
}
