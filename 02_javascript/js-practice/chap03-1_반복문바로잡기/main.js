// 반복문 결과 바로잡기
// 메뉴마다 안내 문구를 돌려주는 함수를 만들어 배열에 담은 뒤, 나중에 차례로 호출한다.
// TODO: 실행 결과가 기대 출력과 같아지도록 변수 선언만 고친다. (var 를 쓰지 않는다)

var menus = ['열무김치라떼', '우럭스무디', '생갈치쉐이크'];
var announcers = [];

for (var i = 0; i < menus.length; i++) {
    var menu = menus[i];
    announcers.push(function () {
        return `${i + 1}번 메뉴: ${menu}`;
    });
}

for (var j = 0; j < announcers.length; j++) {
    console.log(announcers[j]());
}

console.log(`반복문 밖의 i: ${typeof i}`);
