// 원본을 바꾸는 메서드와 새 배열을 돌려주는 메서드
const prices = [5000, 4500, 6000];

// sort 는 원본 배열을 정렬하고, 정렬한 원본 배열을 돌려준다.
const sorted = prices.sort((a, b) => a - b);
console.log(prices);
console.log(sorted === prices);

// toSorted 는 원본을 그대로 두고, 정렬한 새 배열을 돌려준다. (ES2023)
const scores = [70, 90, 80];
const sortedScores = scores.toSorted((a, b) => b - a);
console.log(scores);
console.log(sortedScores);
console.log(scores === sortedScores);

// map 도 새 배열을 돌려주므로 원본은 그대로이다.
const doubled = scores.map(score => score * 2);
console.log(scores, doubled);

// reverse 는 원본을 바꾼다.
scores.reverse();
console.log(scores);
