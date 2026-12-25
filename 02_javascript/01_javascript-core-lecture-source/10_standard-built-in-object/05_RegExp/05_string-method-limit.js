/* 05_string-method-limit
휴대폰 번호 형식(010-1234-5678)을 문자열 메서드로 검사해 보고, 정규 표현식과 비교한다. */

// 이전 방식 : 문자열 메서드로 조건을 하나씩 검사한다.
function isPhoneByMethod(phone) {
    const parts = phone.split('-');
    if (parts.length !== 3) return false;                      // 하이픈으로 세 덩어리인가?

    const first = parts[0];
    const middle = parts[1];
    const last = parts[2];
    const isDigits = (text) => text !== '' && text.split('').every((ch) => ch >= '0' && ch <= '9');
    if (!isDigits(first) || !isDigits(middle) || !isDigits(last)) return false;   // 모두 숫자인가?

    // 자릿수가 3, 3~4, 4인가?
    return first.length === 3 && (middle.length === 3 || middle.length === 4) && last.length === 4;
}

// 정규 표현식 : 형식 전체를 패턴 하나로 적는다.
function isPhoneByRegExp(phone) {
    return /^\d{3}-\d{3,4}-\d{4}$/.test(phone);
}

const phones = ['010-1234-5678', '010-123-4567', '010-12a4-5678', '01012345678', '010-1234-56780'];
for (const phone of phones) {
    console.log(phone, isPhoneByMethod(phone), isPhoneByRegExp(phone));
}
