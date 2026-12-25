'use strict';
// 엄격 모드를 켠 파일에서 오류가 되는 경우

// 1. 암묵적 전역 : 선언하지 않은 변수에 값을 넣으면 ReferenceError가 난다.
try {
    count = 1;
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

// 2. delete는 객체의 프로퍼티에만 쓴다.
const student = { name: '유관순', age: 16 };
delete student.age;     // 프로퍼티 삭제는 엄격 모드에서도 된다.
console.log(student);
// const x = 1;
// delete x;            -> SyntaxError: Delete of an unqualified identifier in strict mode.

// 3. 매개변수 이름 중복
// function sum(a, a) { return a + a; }   -> SyntaxError: Duplicate parameter name not allowed in this context

// 4. with문
// with (student) { console.log(name); }  -> SyntaxError: Strict mode code may not include a with statement

// 2~4번의 SyntaxError는 코드를 실행하기 전 파일을 읽는 단계에서 난다.
// 주석을 풀면 1번을 포함해 이 파일의 어떤 줄도 실행되지 않는다.
console.log('엄격 모드 예제 끝');
