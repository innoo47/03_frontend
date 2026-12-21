// 배열 정렬
// sort 는 비교 함수를 넘기지 않으면 요소를 문자열로 바꿔 유니코드 순서로 정렬한다.
const numbers = [1, 10, 2, 100, 25];
numbers.sort();
console.log(numbers);   // 숫자 크기 순이 아니다.

// 비교 함수 (a, b) 가 음수를 돌려주면 a 를 앞에, 양수를 돌려주면 b 를 앞에 둔다. 0이면 순서를 바꾸지 않는다.
numbers.sort((a, b) => a - b);
console.log(numbers);
numbers.sort((a, b) => b - a);
console.log(numbers);

// 문자열은 비교 함수 없이 유니코드 순서(오름차순)로 정렬된다. 한글과 영어 소문자는 사전 순과 같다.
const fruits = ['바나나', '사과', '귤'];
fruits.sort();
console.log(fruits);

// 객체 배열은 비교 함수에서 비교할 프로퍼티를 꺼낸다.
const menus = [
    { menuName: '홍어마카롱', menuPrice: 9000 },
    { menuName: '열무김치라떼', menuPrice: 4500 },
    { menuName: '생갈치쉐이크', menuPrice: 6000 }
];
menus.sort((a, b) => a.menuPrice - b.menuPrice);
console.log(menus);
