// 회문 검사
// 회문은 앞에서 읽어도 뒤에서 읽어도 같은 말이다. (예: 기러기)
// isPalindrome(word)는 word가 회문이면 true, 아니면 false를 돌려준다.
// 영어는 대문자와 소문자를 구별하지 않는다.

// TODO: isPalindrome 함수를 작성한다.


// 아래 코드는 고치지 않는다.
const words = ['기러기', '토마토', '스위스', '인도인', '별똥별', '우별림', 'Level', 'Java'];
words.forEach(word => console.log(`${word}: ${isPalindrome(word)}`));
