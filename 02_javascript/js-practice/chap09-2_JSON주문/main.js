// JSON 주문 데이터 다루기
// 서버에서 받은 주문 목록이 JSON 문자열로 들어왔다. 아래 json은 고치지 않는다.
const json = '[{"orderNo":1,"menuName":"열무김치라떼","price":4500,"quantity":4},'
    + '{"orderNo":2,"menuName":"홍어마카롱","price":9000,"quantity":1},'
    + '{"orderNo":3,"menuName":"정어리빙수","price":10000,"quantity":3}]';

// TODO 1: json을 객체 배열 orders로 바꾼다.

// TODO 2: 주문마다 amount(price × quantity) 프로퍼티를 더한 새 배열 withAmount를 만든다.

// TODO 3: amount가 15000 이상인 주문만 골라 orderNo와 amount만 담은 객체 배열을 만든다.
//         그 배열을 들여쓰기 2칸의 JSON 문자열 report로 바꾼다.


// 아래 코드는 고치지 않는다.
console.log(typeof json, Array.isArray(orders));
console.log(orders[1].menuName);
console.log(withAmount.map(order => order.amount).join(', '));
console.log(orders[0].amount);
console.log(report);
console.log(typeof report);
