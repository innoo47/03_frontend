// 반복문과 클로저
// var 로 선언한 i 는 반복문 전체에 하나뿐이라, 함수 세 개가 모두 같은 i 를 기억한다.
const varFuncs = [];
for (var i = 0; i < 3; i++) {
    varFuncs.push(function () { return i; });
}
console.log(varFuncs[0](), varFuncs[1](), varFuncs[2]());

// let 으로 선언한 k 는 반복할 때마다 새로 만들어져, 함수마다 다른 k 를 기억한다.
const letFuncs = [];
for (let k = 0; k < 3; k++) {
    letFuncs.push(function () { return k; });
}
console.log(letFuncs[0](), letFuncs[1](), letFuncs[2]());
