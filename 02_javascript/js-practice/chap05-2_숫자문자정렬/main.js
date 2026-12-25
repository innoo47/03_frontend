// 숫자·문자 정렬
const numbers = [20, 100, 37, 54, 88, 9];
const strings = ['wow', 'js', 'party', 'hello'];

// TODO: numbers 를 숫자 오름차순으로 정렬한다.
numbers.sort((a, b) => a - b);
console.log(numbers);

// TODO: numbers 를 숫자 내림차순으로 정렬한다.
numbers.sort((a, b) => b - a);
console.log(numbers);

// TODO: strings 를 사전 순(오름차순)으로 정렬한다.
strings.sort();
console.log(strings);

// TODO: strings 를 사전 역순(내림차순)으로 정렬한다.
strings.sort().reverse();
console.log(strings);
