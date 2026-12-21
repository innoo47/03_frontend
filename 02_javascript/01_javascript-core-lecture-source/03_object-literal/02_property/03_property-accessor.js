// 프로퍼티 접근
const dog = {
    name : '뽀삐',
    eat : function(food) {
        console.log(`${this.name}(은)는 ${food}(을)를 맛있게 먹어요~`);
    }
};

// 1. 마침표 표기법(dot notation)
console.log(dog.name);
dog.eat('닭가슴살');

// 2. 대괄호 표기법(square bracket notation)
console.log(dog['name']);
dog['eat']('닭가슴살');
// dog[eat]('닭가슴살'); -> ReferenceError: eat is not defined (따옴표가 없으면 eat 이라는 변수를 찾는다)

// 대괄호 안에는 변수나 식도 쓸 수 있다. 읽을 프로퍼티 이름이 실행 중에 정해질 때 사용한다.
const key = 'name';
console.log(dog[key]);

// 프로퍼티 키가 식별자 규칙을 준수하지 않을 경우 대괄호 표기법을 써야 한다.
const obj = {
    'dash-key' : 'dash-value',
    0 : 1
};

// console.log(obj.dash-key);
// console.log(obj.'dash-key');
// console.log(obj[dash-key]);
console.log(obj['dash-key']);

// console.log(obj.0);
// console.log(obj.'0');
console.log(obj[0]);
console.log(obj['0']);