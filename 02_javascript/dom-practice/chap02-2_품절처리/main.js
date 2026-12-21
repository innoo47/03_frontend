// 품절 메뉴 바꾸기와 지우기
// 1. 판매를 끝낸 메뉴(endedCodes)의 li를 지운다.
// 2. 품절 메뉴(soldOutCodes)의 li를 새 li로 바꾼다.
//    - 새 li: sold-out 클래스, 원래 li와 같은 data-code, 글자는 「앙버터김치찜 (품절)」처럼 메뉴 이름 뒤에 (품절)
//      (새 li에는 strong과 가격 없이 이 글자만 넣는다)
// 3. 목록(#menu-list) 바로 뒤에 <p class="notice">품절 2개, 판매 종료 1개</p>를 넣는다. (개수는 배열 길이로 쓴다)
// 두 배열의 값이 바뀌어도 코드를 고치지 않아도 되게 작성한다.

const soldOutCodes = [5, 10];
const endedCodes = [15];

// TODO: 판매를 끝낸 메뉴를 지운다.

// TODO: 품절 메뉴를 새 li로 바꾼다.

// TODO: 목록 뒤에 안내 문단을 넣는다.
