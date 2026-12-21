/* 04_number-format
금액처럼 큰 숫자는 세 자리마다 쉼표를 넣어 보여 준다. */

// 이전 방식 : 숫자를 문자열로 바꾼 뒤 뒤에서부터 세 자리마다 쉼표를 직접 넣는다.
function addComma(number) {
    const digits = String(number);
    let result = '';
    for (let i = 0; i < digits.length; i++) {
        if (i > 0 && (digits.length - i) % 3 === 0) result += ',';
        result += digits[i];
    }
    return result;
}

console.log(addComma(4500));
console.log(addComma(35000));
console.log(addComma(-200));        // 음수 기호도 한 자리로 세어 쉼표가 잘못 들어간다.
console.log(addComma(1234.5));      // 소수점 아래까지 세어 쉼표가 잘못 들어간다.
console.log('--------------------');

// Number.prototype.toLocaleString : 지역(로케일) 형식에 맞게 숫자를 문자열로 바꾼다.
// 'ko-KR'은 한국어·대한민국 형식이다.
console.log((4500).toLocaleString('ko-KR'));
console.log((35000).toLocaleString('ko-KR'));
console.log((-200).toLocaleString('ko-KR'));
console.log((1234.5).toLocaleString('ko-KR'));

const price = 13000;
console.log(`${price.toLocaleString('ko-KR')}원`);

// 옵션 객체를 넘기면 통화 기호를 붙일 수 있다.
console.log(price.toLocaleString('ko-KR', { style: 'currency', currency: 'KRW' }));

// toFixed는 소수 자릿수만 맞추고 쉼표는 넣지 않는다.
console.log((1234.5).toFixed(2));
