// 메서드를 프로토타입에 두기
// 생성자 함수 안에서 메서드를 만들면 인스턴스를 만들 때마다 같은 일을 하는 함수가 새로 만들어진다.
function OldStudent(name, age) {
    this.name = name;
    this.age = age;
    this.getInfo = function () {
        return `${this.name}(은)는 ${this.age}세입니다.`;
    };
}

const old1 = new OldStudent('유관순', 16);
const old2 = new OldStudent('홍길동', 20);
console.log(old1.getInfo === old2.getInfo);     // 인스턴스마다 다른 함수이다.
console.log(Object.keys(old1));

// 메서드를 생성자 함수의 prototype에 두면 모든 인스턴스가 함수 하나를 함께 쓴다.
function Student(name, age) {
    this.name = name;
    this.age = age;
}
Student.prototype.getInfo = function () {
    return `${this.name}(은)는 ${this.age}세입니다.`;
};

const student1 = new Student('유관순', 16);
const student2 = new Student('홍길동', 20);
console.log(student1.getInfo());
console.log(student2.getInfo());
console.log(student1.getInfo === student2.getInfo);     // 같은 함수를 함께 쓴다.
console.log(Object.keys(student1));                     // 인스턴스에는 데이터만 있다.
console.log(Object.getPrototypeOf(student1) === Student.prototype);
console.log(student1 instanceof Student);

// prototype을 다른 객체로 통째로 바꾸면 기본으로 있던 constructor가 사라진다.
function Teacher(name) {
    this.name = name;
}
Teacher.prototype = {
    teach() {
        return `${this.name} 선생님이 수업한다.`;
    }
};
const teacher = new Teacher('이순신');
console.log(teacher.teach());
console.log(teacher.constructor === Teacher);
console.log(teacher.constructor === Object);    // 프로토타입 체인 위 Object.prototype의 constructor를 찾았다.
