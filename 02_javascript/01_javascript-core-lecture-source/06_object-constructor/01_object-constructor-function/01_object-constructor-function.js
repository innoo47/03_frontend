// object 생성자 함수
// new 연산자와 함께 Object 생성자 함수를 호출하면 빈 객체를 생성하여 반환한다.
const student = new Object();
student.name = "유관순";
student.age = 16;
console.log(student);

console.log(`==========================`);

// 이게 더 많이 쓰임
const teacher = {};
teacher.name = `신사임당`;
console.log(teacher);