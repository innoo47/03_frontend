// &&, ||, ?? 로 값 고르기
// 1. && 는 왼쪽 값이 Falsy이면 왼쪽 값을, Truthy이면 오른쪽 값을 돌려준다.
console.log(true && '품절');
console.log(false && '품절');
console.log(3 && '새 알림 3개');
console.log(0 && '새 알림 0개');   // 0은 Falsy이므로 0이 그대로 나온다.

// 2. 여러 조각 중 false 인 조각을 빼고 이어 붙이기
//    false, null, undefined 는 빼고 싶지만 0 은 숫자이므로 남는다.
const noticeCount = 0;
const parts = ['메뉴판', noticeCount && `새 알림 ${noticeCount}개`];
console.log(parts.filter((part) => part !== false).join(' | '));

// 3. 조건을 참·거짓이 되는 식으로 바꾸면 0 이 섞이지 않는다.
const fixedParts = ['메뉴판', noticeCount > 0 && `새 알림 ${noticeCount}개`];
console.log(fixedParts.filter((part) => part !== false).join(' | '));

// 4. || 는 Falsy 이면 오른쪽 값을, ?? 는 null·undefined 일 때만 오른쪽 값을 고른다.
const discountRate = 0;
console.log(`|| : ${discountRate || 10}%`);   // 0 이 Falsy 라서 10 이 나온다.
console.log(`?? : ${discountRate ?? 10}%`);   // 0 은 null·undefined 가 아니므로 0 이 남는다.
