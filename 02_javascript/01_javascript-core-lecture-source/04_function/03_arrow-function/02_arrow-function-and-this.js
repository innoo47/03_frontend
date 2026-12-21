// 화살표 함수와 this
// 메서드 안에서 콜백으로 일반 함수를 넘기면, 그 콜백의 this는 메서드를 부른 객체가 아니다.
// 화살표 함수는 자신의 this를 만들지 않고 바깥 함수(메서드)의 this를 그대로 쓴다.
const theater = {
    store: '건대점',
    titles: ['어벤저스', '겨울왕국'],
    showWithFunction() {
        this.titles.forEach(function (title) {
            // 이 함수는 객체 없이 호출되므로 this가 theater가 아니다.
            console.log(`${this.store} : ${title}`);
        });
    },
    showWithArrow() {
        // 화살표 함수의 this는 showWithArrow의 this, 즉 theater이다.
        this.titles.forEach(title => console.log(`${this.store} : ${title}`));
    }
};

theater.showWithFunction();
theater.showWithArrow();

// 화살표 함수는 new로 호출할 수 없다.
const arrowFunc = () => {};
// new arrowFunc(); -> TypeError: arrowFunc is not a constructor
