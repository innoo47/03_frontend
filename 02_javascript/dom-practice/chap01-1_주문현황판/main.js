// 주문 현황판
// 1번 주문의 상태: 글자를 「완료」로 바꾸고, waiting 클래스를 빼고 done 클래스를 붙인다.
// 2번 주문의 상태: 글자를 「조리 중」으로 바꾸고, waiting 클래스를 cooking 클래스로 바꾼다.
// 3번 주문은 그대로 둔다.

// TODO: 1번과 2번 주문의 상태 요소를 찾는다.
const $stateWait = document.querySelectorAll(".order .state");

// TODO: 1번 주문의 글자와 클래스를 바꾼다.
$stateWait[0].textContent = "완료";
$stateWait[0].classList.remove("waiting");
$stateWait[0].classList.add("done");

// TODO: 2번 주문의 글자와 클래스를 바꾼다.
$stateWait[1].textContent = "조리 중";
$stateWait[1].classList.replace("waiting", "cooking");
