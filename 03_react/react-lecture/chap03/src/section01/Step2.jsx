// 3-1 2단계: 1단계의 고정된 값을 props로 바꿔, 부모가 카드마다 다른 값을 넘긴다.
/*
props란?
properties의 줄임말로, 부모 컴포넌트가 자식 컴포넌트에게 넘기는 값이다.
HTML 태그에 속성을 적듯이 컴포넌트 태그에 이름="값"으로 적는다.
자식 컴포넌트는 넘겨받은 값을 모두 담은 객체 하나를 첫째 매개변수로 받는다.
*/

// 자식 컴포넌트: props 객체에서 name과 price를 꺼내 쓴다.
function MenuCard(props) {
  console.log('MenuCard가 받은 props:', props);

  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
      <h3>{props.name}</h3>
      <p>{props.price.toLocaleString()}원</p>
    </div>
  );
}

// 부모 컴포넌트: 같은 MenuCard에 다른 값을 넘겨 세 번 쓴다.
// 문자열은 따옴표로, 숫자처럼 문자열이 아닌 값은 중괄호로 넘긴다.
function PropsBasic() {
  return (
    <div>
      <h1>props로 값 넘기기</h1>
      <MenuCard name="열무김치라떼" price={4500} />
      <MenuCard name="우럭스무디" price={5000} />
      <MenuCard name="생갈치쉐이크" price={6000} />
    </div>
  );
}

export default PropsBasic;
