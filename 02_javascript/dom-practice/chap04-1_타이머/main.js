// 초 세기 타이머
// 시작: 1초마다 1씩 늘려 #seconds에 「3초」처럼 쓴다. 이미 세는 중이면 아무것도 하지 않는다.
// 정지: 세기를 멈춘다. 숫자는 그대로 둔다.
// 초기화: 세기를 멈추고 0초로 되돌린다.

let seconds = 0;
let intervalId = null; // 세는 중이 아니면 null

// TODO: #seconds에 지금 초를 쓰는 함수를 작성한다.
const $seconds = document.querySelector("#seconds");
// TODO: 시작 버튼
function render() {
  $seconds.textContent = `${seconds}초`;
}

// TODO: 정지 버튼
function stop() {
  clearInterval(intervalId);
  intervalId = null;
}

// TODO: 초기화 버튼
document.querySelector("#start").addEventListener("click", () => {
  if (intervalId != null) return;

  intervalId = setInterval(() => {
    seconds++;
    render();
  }, 1000);
});

document.querySelector("#stop").addEventListener("click", stop);

document.querySelector("#reset").addEventListener("click", () => {
  stop();
  seconds = 0;
  render();
});
