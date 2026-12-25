// 삼항 연산자 : 조건에 따라 두 값 중 하나를 고르는 식
const menu = { menuName: '우럭스무디', menuPrice: 5000, orderableStatus: 'N' };

// 1. if 문은 값이 아니므로, 결과를 변수에 담으려면 변수를 먼저 선언해야 한다.
let statusText;
if (menu.orderableStatus === 'Y') {
    statusText = '주문 가능';
} else {
    statusText = '품절';
}
console.log(`if 문 : ${statusText}`);

// 2. 삼항 연산자는 식이므로 결과를 바로 const 변수에 담을 수 있다.
const label = menu.orderableStatus === 'Y' ? '주문 가능' : '품절';
console.log(`삼항 연산자 : ${label}`);

// 3. 식이므로 템플릿 리터럴의 ${} 안에도 바로 쓸 수 있다.
console.log(`${menu.menuName} (${menu.orderableStatus === 'Y' ? '주문 가능' : '품절'})`);

// 4. 함수에서 값을 돌려줄 때도 return 한 줄로 쓸 수 있다.
const getButtonText = (soldOut) => soldOut ? '재입고 알림' : '담기';
console.log(getButtonText(true));
console.log(getButtonText(false));
