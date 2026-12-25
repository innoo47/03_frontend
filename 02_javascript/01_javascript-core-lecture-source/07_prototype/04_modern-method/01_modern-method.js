// 프로토타입 접근 시 사용하는 모던 메소드
const user = {
    activate : true
};

// Object.create(proto) : [[Prototype]] 이 proto를 참조하는 빈 객체를 만드는 메소드
const student = Object.create(user);
console.log(student.activate);
// Object.getPrototypeOf(obj) : obj의 [[Prototype]] 반환
console.log(Object.getPrototypeOf(student));
console.log(Object.getPrototypeOf(student) === user);
// Object.setPrototypeOf(obj, proto) : obj의 [[Prototype]] 을 proto가 되도록 설정
Object.setPrototypeOf(student, {});
console.log(Object.getPrototypeOf(student));
console.log(Object.getPrototypeOf(student) === user);

// __proto__ 를 getter, setter로 직접 사용하면 키가 "__proto__" 일 때 에러 없이
// 프로퍼티가 추가되지 않고 프로토타입이 바뀌는(원시 값이면 무시되는)
// 의도치 않은 상황이 생길 수도 있으므로 메소드 사용을 권장한다.
const obj = Object.create(user);
let key = "__proto__";
console.log(obj[key]);
obj[key] = { test : "새로운 객체 덮어쓰기!" };
console.log(obj[key]);
console.log(obj.__proto__);
