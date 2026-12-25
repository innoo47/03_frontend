// 프로토타입 규칙
const user = {
    id: 'user',
    login() {
        console.log(`${this.id}님 로그인 되었습니다.`);
    }
};

const student = { __proto__: user };
const teacher = { __proto__: user };

// 1. 메서드는 공유되지만 객체의 상태는 공유되지 않는다.
student.id = '홍길동';
teacher.id = '신사임당';
student.login();
teacher.login();
user.login();       // 프로토타입의 id는 그대로이다.

// 2. __proto__의 값은 객체나 null만 될 수 있다. 다른 자료형은 무시된다.
student.__proto__ = 100;
console.log(Object.getPrototypeOf(student) === user);

// 3. 프로토타입 체인은 순환할 수 없다. (student → user → student → …)
try {
    user.__proto__ = student;
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

// 4. 객체 자신의 프로퍼티인지 확인한다. Object.hasOwn은 ES2022에 추가되었다.
console.log(student.hasOwnProperty('id'), student.hasOwnProperty('login'));
console.log(Object.hasOwn(student, 'id'), Object.hasOwn(student, 'login'));
// Object.keys는 객체 자신의 프로퍼티만 돌려준다. (for...in과 다르다)
console.log(Object.keys(student));
