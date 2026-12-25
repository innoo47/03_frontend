// 생성자 함수와 클래스 비교
// 클래스로 만든 인스턴스도 프로토타입으로 메서드를 함께 쓴다.

// 생성자 함수 : 메서드를 prototype에 따로 붙인다.
function StudentFunction(name) {
    this.name = name;
}
StudentFunction.prototype.introduce = function () {
    return `저는 ${this.name}입니다.`;
};

// 클래스 : 클래스 안에 적은 메서드가 prototype에 들어간다.
class StudentClass {
    constructor(name) {
        this.name = name;
    }
    introduce() {
        return `저는 ${this.name}입니다.`;
    }
}

const student1 = new StudentFunction('강감찬');
const student2 = new StudentClass('강감찬');
console.log(student1.introduce(), student2.introduce());
console.log(Object.getPrototypeOf(student1) === StudentFunction.prototype);
console.log(Object.getPrototypeOf(student2) === StudentClass.prototype);
console.log(Object.getOwnPropertyNames(StudentClass.prototype));
console.log(typeof StudentClass);   // 클래스의 정체는 함수이다.

// 상속 : 생성자 함수는 프로토타입 체인을 직접 잇는다.
function GraduateFunction(name) {
    StudentFunction.call(this, name);   // 부모 생성자 함수를 this와 함께 호출한다.
}
GraduateFunction.prototype = Object.create(StudentFunction.prototype);
GraduateFunction.prototype.constructor = GraduateFunction;

// 상속 : 클래스는 extends가 같은 일을 한다.
class GraduateClass extends StudentClass {}

const graduate1 = new GraduateFunction('이순신');
const graduate2 = new GraduateClass('이순신');
console.log(graduate1.introduce(), graduate2.introduce());
console.log(Object.getPrototypeOf(GraduateFunction.prototype) === StudentFunction.prototype);
console.log(Object.getPrototypeOf(GraduateClass.prototype) === StudentClass.prototype);
// instanceof는 프로토타입 체인에 그 생성자의 prototype이 있는지 확인한다.
console.log(graduate1 instanceof StudentFunction, graduate2 instanceof StudentClass);

// 생성자 함수는 new 없이 호출해도 막히지 않지만 클래스는 TypeError가 난다.
try {
    StudentClass('세종');
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}
