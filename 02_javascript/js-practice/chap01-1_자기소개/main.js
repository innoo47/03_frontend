// 자기소개 출력
// 1. 이름(홍길동), 나이(20), 수강 여부(true)를 변수 세 개에 담는다.
// TODO: 변수 세 개를 선언한다.
const name = `홍길동`;
const age = 20;
const isEnrolled = true;

// 2. 변수마다 「항목 이름: 값 (자료형)」 한 줄을 출력한다. 항목 이름은 이름, 나이, 수강 중이다.
// TODO: 세 줄을 출력한다.
console.log(`이름: ${name} (${typeof(name)})`);
console.log(`나이: ${age} (${typeof(age)})`);
console.log(`수강 중: ${isEnrolled} (${typeof(isEnrolled)})`);

// 3. 템플릿 리터럴로 자기소개 두 줄을 출력한다. 내년 나이는 계산해서 넣는다.
// TODO: 두 줄을 출력한다.
const intro = `안녕하세요. ${age}살 ${name}입니다.
내년에는 ${age + 1}살이 됩니다.`;
console.log(intro);


