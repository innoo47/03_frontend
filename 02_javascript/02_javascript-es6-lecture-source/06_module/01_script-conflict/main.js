// 화면에 글자를 넣는 코드는 DOM 장에서 자세히 배운다.
// 메뉴 가격을 보여 주려고 했지만 drink.js의 format이 호출된다.
document.querySelector('#menu').textContent = format('열무김치라떼', 4500);
document.querySelector('#drink').textContent = format('우럭스무디', 'L');
