// new.target (ES2015)
// 생성자 함수가 new 없이 호출되는 실수를 막는다.
// new와 함께 호출하면 new.target은 함수 자신이고, new 없이 호출하면 undefined이다.

// 방법 1. new 없이 호출했다면 new를 붙여 다시 호출한 결과를 돌려준다.
function Student(name, age) {
    if (!new.target) {
        return new Student(name, age);
    }
    this.name = name;
    this.age = age;
}

const student1 = new Student('세종', 22);
const student2 = Student('장영실', 30);     // new를 빠뜨렸다.
console.log(student1);
console.log(student2);
console.log(student2 instanceof Student);

// 방법 2. new 없이 호출했다면 오류를 던져 실수를 바로 알린다.
function Teacher(name) {
    if (!new.target) {
        throw new TypeError('Teacher는 new와 함께 호출해야 한다.');
    }
    this.name = name;
}

try {
    Teacher('신사임당');
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}
console.log(new Teacher('신사임당'));
