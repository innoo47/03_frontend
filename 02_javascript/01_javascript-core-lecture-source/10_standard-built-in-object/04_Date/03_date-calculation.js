/* 03_date-calculation
연, 월, 일을 숫자로 넘겨 만든 Date 객체는 실행하는 컴퓨터의 시간대 기준 날짜이다.
같은 방식으로 만든 날짜끼리 비교하고 get 메서드로 꺼내면 어느 나라에서 실행해도 결과가 같다. */

// 월은 0부터 센다. 12월은 11이다.
const christmas = new Date(2026, 11, 25);
console.log(christmas.getFullYear());
console.log(christmas.getMonth());          // 11 (12월)
console.log(christmas.getMonth() + 1);      // 사람이 읽는 월
console.log(christmas.getDate());
console.log(christmas.getDay());            // 일요일부터 토요일을 0~6으로 반환

// getDay의 숫자를 요일 이름으로 바꿀 때는 배열을 쓴다.
const WEEK_DAYS = ['일', '월', '화', '수', '목', '금', '토'];
console.log(`${WEEK_DAYS[christmas.getDay()]}요일`);

// 범위를 넘는 값은 다음 단위로 넘어간다. 월에 12를 넣으면 다음 해 1월이 된다.
const nextYear = new Date(2026, 12, 1);
console.log(`${nextYear.getFullYear()}년 ${nextYear.getMonth() + 1}월`);

// Date 객체끼리 빼면 두 시각 사이의 밀리초가 나온다.
const today = new Date(2026, 11, 23);
const diff = christmas - today;
console.log(diff);
console.log(`크리스마스까지 ${diff / (1000 * 60 * 60 * 24)}일`);

// set 메서드는 원래 Date 객체를 바꾼다. 날짜 계산 전에 복사본을 만들면 원래 값을 지킬 수 있다.
const lastDay = new Date(2026, 11, 31);
const nextDay = new Date(lastDay);
nextDay.setDate(nextDay.getDate() + 1);
console.log(`${lastDay.getFullYear()}년 ${lastDay.getMonth() + 1}월 ${lastDay.getDate()}일`);
console.log(`${nextDay.getFullYear()}년 ${nextDay.getMonth() + 1}월 ${nextDay.getDate()}일`);
