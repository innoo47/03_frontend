// 성적 순 정렬
const studentList = [
    { firstName: '길동', lastName: '홍', score: 60 },
    { firstName: '감찬', lastName: '강', score: 70 },
    { firstName: '관순', lastName: '유', score: 80 }
];

// TODO: sortFromScore(arr) — arr 를 점수가 높은 순으로 정렬한다. (원본 배열을 바꾼다)
function sortFromScore(arr) {
    arr.sort((a, b) => b.score - a.score);
}

// TODO: makeFullName(arr) — { name: 성 + 이름, score: 점수 } 객체로 이루어진 새 배열을 돌려준다.
function makeFullName(arr) {
    return arr.map(p => ({ name: p.lastName + p.firstName, score: p.score}));
}


// 아래 코드는 고치지 않는다.
sortFromScore(studentList);
console.log(studentList);
console.log(makeFullName(studentList));
