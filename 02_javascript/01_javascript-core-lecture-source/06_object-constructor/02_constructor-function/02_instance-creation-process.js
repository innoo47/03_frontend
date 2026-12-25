// 인스턴스 생성 과정
function Student(name, age) {
    // 1. new 연산자와 함께 호출 될 경우 암묵적으로 인스턴스가 생성 되며
    // this에 바인딩 되는 과정이 함수 몸체가 실행되기 전에 일어난다.
    console.log(this);
    // 2. this에 바인딩 되어 있는 인스턴스에 프로퍼티를 추가한다.
    this.name = name;
    this.age = age;
    this.getInfo = function() {
        return `${this.name}(은)는 ${this.age}세입니다.`;
    }
    // 3. 완성 된 인스턴스가 바인딩 된 this가 암묵적으로 반환 된다.
    // return {}; -> 명시적으로 객체를 반환하면 암묵적인 this 반환이 무시 된다.
    // return 1; -> 명시적으로 원시 값을 반환하면 return 구문이 무시 되고 this가 반환 된다.
}

const student = new Student('장보고', 35);
console.log(student);
console.log(student.getInfo());