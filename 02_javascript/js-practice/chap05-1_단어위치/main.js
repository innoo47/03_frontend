// 단어 위치 찾기
const str = '사과,바나나,당근,김밥,치즈,떡볶이,햄버거,환타,사이다,콜라,고양이,강아지';

// TODO: findWord(str, word) 함수를 작성한다.
//  - str 을 쉼표로 나눈 단어 목록에서 word 의 인덱스를 찾는다.
//  - 있으면 「단어: 인덱스 N (N+1번째 단어)」를 돌려준다.
//  - 없으면 「단어: 목록에 없습니다.」를 돌려준다.
//  - str 이나 word 를 넘기지 않으면 「결과를 확인할 수 없습니다.」를 돌려준다.

function findWord(str, word) {
    if (!str || !word) {
        return '결과를 확인할 수 없습니다.';
    }

    const index = str.split(',').indexOf(word);

    if (index === -1) {
        return `${word}: 목록에 없습니다.`;
    }

    return `${word}: 인덱스 ${index} (${index + 1}번째 단어)`;
}


// 아래 코드는 고치지 않는다.
console.log(findWord(str, '고양이'));
console.log(findWord(str, '사과'));
console.log(findWord(str, '샌드위치'));
console.log(findWord(str));
