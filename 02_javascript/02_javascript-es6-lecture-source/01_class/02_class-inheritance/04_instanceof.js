// instanceof
// 객체 instanceof 클래스 : 객체가 그 클래스(또는 그 자식 클래스)로 만든 인스턴스이면 true를 반환한다.
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Tiger extends Animal {}

const tiger = new Tiger('백두산 호랑이');
const animal = new Animal('이름 없는 동물');

console.log(tiger instanceof Tiger);
console.log(tiger instanceof Animal);     // 부모 클래스로 검사해도 true
console.log(animal instanceof Tiger);     // 부모 인스턴스는 자식 클래스의 인스턴스가 아니다.
console.log(tiger instanceof Object);     // 모든 객체는 Object의 인스턴스이다.

// 원시 값은 어떤 클래스의 인스턴스도 아니다. 원시 값의 타입은 typeof로 확인한다.
console.log('호랑이' instanceof String);
console.log(typeof '호랑이');
