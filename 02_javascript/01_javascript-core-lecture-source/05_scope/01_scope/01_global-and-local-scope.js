// 전역과 지역 스코프
// 전역 : 코드의 가장 바깥 영역, 전역에 변수를 선언하면 전역 변수가 되어 어디서든 참조 가능
// 지역 : 함수 내부 몸체, 지역에 변수를 선언하면 지역 변수가 되어 자신의 지역 스코프와
// 하위 지역 스코프에서 참조 가능

const x = 'global x';
const y = 'global y';

function outer() {
	const z = "outer's local z";
	console.log(x);
	console.log(y);
	console.log(z);

	function inner() {
		const x = "inner's local x";
		console.log(x);
		console.log(y);
		console.log(z);
	}
	inner();
}

outer();

console.log(x);
console.log(y);
// console.log(z); -> ReferenceError: z is not defined (z는 outer 함수의 지역 변수)
