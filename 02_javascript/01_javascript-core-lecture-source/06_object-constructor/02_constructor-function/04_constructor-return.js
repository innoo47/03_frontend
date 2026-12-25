// 생성자 함수의 return
// 생성자 함수 안에서 return은 생략하는 것이 기본이다.

// 명시적으로 객체를 반환하면 암묵적인 this 반환이 무시되고 그 객체가 결과가 된다.
function ReturnObject(name) {
    this.name = name;
    return { message: '직접 반환한 객체' };
}

// 명시적으로 원시 값을 반환하면 return 문이 무시되고 this가 반환된다.
function ReturnPrimitive(name) {
    this.name = name;
    return 1;
}

console.log(new ReturnObject('이순신'));
console.log(new ReturnPrimitive('이순신'));
