// 요일과 남은 시간
// 1. getWeekDay(year, month, date)는 그 날의 요일을 한 글자로 돌려준다. (month는 1~12)
// 2. getSecondsPassed(now)는 now가 가리키는 날의 0시부터 now까지 흐른 초를 돌려준다.
// 3. getSecondsLeft(now)는 now부터 다음 날 0시까지 남은 초를 돌려준다.

// TODO: getWeekDay 함수를 작성한다.
function getWeekDay(year, month, date) {
    const day = new Date(year, month - 1, date);
    const WEEK_DAYS = ['일', '월', '화', '수', '목', '금', '토'];
    return WEEK_DAYS[day.getDay()];
}

// TODO: getSecondsPassed 함수를 작성한다.
function getSecondsPassed(now) {
    const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((now - startDay) / 1000);
}

// TODO: getSecondsLeft 함수를 작성한다.
function getSecondsLeft(now) {
    const startTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    return Math.round((startTomorrow - now) / 1000);
}

// 아래 코드는 고치지 않는다.
console.log(`2022년 6월 21일: ${getWeekDay(2022, 6, 21)}요일`);
console.log(`2022년 12월 12일: ${getWeekDay(2022, 12, 12)}요일`);
console.log(`2026년 12월 23일: ${getWeekDay(2026, 12, 23)}요일`);

// 실행할 때마다 결과가 바뀌지 않도록 지금 시각을 2026년 12월 23일 오후 9시 30분으로 정한다.
const now = new Date(2026, 11, 23, 21, 30, 0);
console.log(`0시부터 ${getSecondsPassed(now)}초가 흘렀다.`);
console.log(`내일 0시까지 ${getSecondsLeft(now)}초 남았다.`);
