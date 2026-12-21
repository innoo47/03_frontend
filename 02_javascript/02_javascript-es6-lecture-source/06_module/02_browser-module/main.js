// 이름 붙여 내보낸 값은 중괄호 안에 같은 이름으로 가져온다.
import { TAX_RATE, format } from './menu.js';
// 기본으로 내보낸 값은 중괄호 없이 원하는 이름으로 가져온다.
import formatDrink from './drink.js';

// 화면에 글자를 넣는 코드는 DOM 장에서 자세히 배운다.
document.querySelector('#menu').textContent = format('열무김치라떼', 4500);
document.querySelector('#drink').textContent = formatDrink('우럭스무디', 'L');
document.querySelector('#tax').textContent = `${TAX_RATE * 100}%`;
