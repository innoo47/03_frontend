// 범위 밖 값 지우기
// TODO: filterRange(arr, a, b) 함수를 작성한다.
//  - a 이상 b 이하가 아닌 값을 arr 에서 지운다. (새 배열을 만들지 않고 원본 배열을 바꾼다)
//  - 아무 값도 돌려주지 않는다.
function filterRange(arr, a, b) {
    for(let i = arr.length -1 ; i >= 0; i--) {
        if(arr[i] < a || arr[i] > b) {
            arr.splice(i, 1);
        }
    }
}

// 아래 코드는 고치지 않는다.
const arr = [5, 3, 8, 1, 10, 4];
filterRange(arr, 1, 5);
console.log(arr);

const scores = [95, 40, 101, -5, 70, 120, 88];
filterRange(scores, 0, 100);
console.log(scores);
